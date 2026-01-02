import Report from './components/Report'

function App() {
  return (
    // Added overflow-x-hidden to prevent horizontal scrolling on the main viewport
    <div className="h-screen bg-slate-100 py-8 px-0 sm:px-6 lg:px-8 font-vazir overflow-x-hidden overflow-y-auto no-scrollbar" dir="rtl">
      <Report />
    </div>
  )
}

export default App
