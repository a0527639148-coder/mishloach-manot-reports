import { useEffect, useMemo, useState } from 'react'
import { BarChart3, ChevronLeft, Download, FileSpreadsheet, Loader2, LogIn, LogOut, RefreshCw, Search, ShieldCheck, Users } from 'lucide-react'
import * as XLSX from 'xlsx'
import { supabase } from './supabase'
import { allReports, reportGroups } from './reports'

function Login({ onSignedIn }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    setLoading(true); setError('')
    const { data, error: signError } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (signError) return setError('פרטי הכניסה אינם נכונים או שהמשתמש עדיין לא נוצר ב־Supabase.')
    onSignedIn(data.session)
  }

  return <main className="login-page">
    <section className="login-card">
      <div className="brand-mark"><FileSpreadsheet size={30} /></div>
      <p className="eyebrow">קופה משלוח מנות</p>
      <h1>מערכת דוחות</h1>
      <p className="muted">כניסה למשתמשים מורשים בלבד</p>
      <form onSubmit={submit}>
        <label>כתובת דוא״ל<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
        <label>סיסמה<input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" /></label>
        {error && <div className="error-box">{error}</div>}
        <button className="primary" disabled={loading}>{loading ? <Loader2 className="spin" size={18}/> : <LogIn size={18}/>} כניסה</button>
      </form>
      <div className="security-note"><ShieldCheck size={17}/> הנתונים נקראים ישירות מ־Supabase בהתאם להרשאות המשתמש.</div>
    </section>
  </main>
}

function Dashboard({ session }) {
  const [selected, setSelected] = useState(null)
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  async function loadReport(report) {
    setSelected(report); setRows([]); setSearch(''); setError(''); setLoading(true)
    const { data, error: queryError } = await supabase.from(report.view).select('*').limit(5000)
    setLoading(false)
    if (queryError) {
      setError(`לא ניתן לקרוא את ${report.view}. יש לבדוק שה־View קיים ושיש למשתמש הרשאת SELECT/RLS.`)
      return
    }
    setRows(data || [])
  }

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return rows
    return rows.filter((row) => Object.values(row).some((value) => String(value ?? '').toLowerCase().includes(term)))
  }, [rows, search])

  const columns = useMemo(() => rows.length ? Object.keys(rows[0]) : [], [rows])

  function download() {
    const ws = XLSX.utils.json_to_sheet(filtered)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'דוח')
    XLSX.writeFile(wb, `${selected.view}.xlsx`)
  }

  if (selected) return <main className="app-shell">
    <header className="topbar"><div><p className="eyebrow">קופה משלוח מנות</p><h1>{selected.label}</h1></div><button className="ghost" onClick={() => supabase.auth.signOut()}><LogOut size={17}/> יציאה</button></header>
    <section className="report-toolbar">
      <button className="back" onClick={() => setSelected(null)}><ChevronLeft size={18}/> חזרה לכל הדוחות</button>
      <div className="toolbar-actions"><label className="search"><Search size={17}/><input placeholder="חיפוש בכל העמודות" value={search} onChange={(e)=>setSearch(e.target.value)}/></label><button className="secondary" onClick={() => loadReport(selected)}><RefreshCw size={17}/> רענון</button><button className="primary small" onClick={download} disabled={!filtered.length}><Download size={17}/> ייצוא לאקסל</button></div>
    </section>
    <section className="report-panel">
      <div className="report-meta"><div><strong>{selected.view}</strong><span>{selected.description}</span></div><span className="count">{filtered.length.toLocaleString('he-IL')} שורות</span></div>
      {loading && <div className="state"><Loader2 className="spin"/> טוען נתונים…</div>}
      {error && <div className="state error-box">{error}</div>}
      {!loading && !error && !rows.length && <div className="state">הדוח תקין אך אינו מכיל כרגע שורות.</div>}
      {!!filtered.length && <div className="table-wrap"><table><thead><tr>{columns.map((c)=><th key={c}>{c}</th>)}</tr></thead><tbody>{filtered.map((row,i)=><tr key={i}>{columns.map((c)=><td key={c}>{String(row[c] ?? '')}</td>)}</tr>)}</tbody></table></div>}
    </section>
  </main>

  return <main className="app-shell">
    <header className="topbar"><div><p className="eyebrow">קופה משלוח מנות</p><h1>מרכז הדוחות</h1><p className="muted">הדוחות הפעילים שנמסרו למזכירות</p></div><div className="user-actions"><span>{session.user.email}</span><button className="ghost" onClick={() => supabase.auth.signOut()}><LogOut size={17}/> יציאה</button></div></header>
    <section className="summary-strip"><div><BarChart3/><strong>{allReports.length}</strong><span>דוחות פעילים</span></div><div><Users/><strong>4</strong><span>תחומי עבודה</span></div><div><ShieldCheck/><strong>Supabase</strong><span>מקור נתונים חי</span></div></section>
    {reportGroups.map((group) => <section className="group" key={group.id} style={{'--accent': group.color}}><div className="group-title"><div><h2>{group.label}</h2><p>{group.description}</p></div><span>{group.reports.length} דוחות</span></div><div className="report-grid">{group.reports.map((report)=><button key={report.view} className="report-card" onClick={()=>loadReport({...report, color:group.color})}><span className="card-icon"><FileSpreadsheet size={22}/></span><span className="card-copy"><strong>{report.label}</strong><small>{report.description}</small><code>{report.view}</code></span><ChevronLeft className="arrow"/></button>)}</div></section>)}
  </main>
}

export default function App() {
  const [session, setSession] = useState(undefined)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => data.subscription.unsubscribe()
  }, [])
  if (session === undefined) return <div className="boot"><Loader2 className="spin"/> טוען מערכת…</div>
  return session ? <Dashboard session={session}/> : <Login onSignedIn={setSession}/>
}
