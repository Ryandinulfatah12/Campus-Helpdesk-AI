import { Trash2 } from "lucide-react"

const mockHistory = [
  { id: "1", title: "Bagaimana cara mengurus KRS?", date: "Hari ini" },
  { id: "2", title: "Jam operasional perpustakaan", date: "Kemarin" },
  { id: "3", title: "Proses pendaftaran semester baru", date: "2 hari lalu" },
]

export default function ChatHistory() {
  return (
    <div className="p-4 space-y-2">
      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Riwayat Percakapan</h3>
      {mockHistory.map((item) => (
        <div key={item.id} className="group p-3 rounded-lg hover:bg-secondary transition-colors cursor-pointer">
          <p className="text-sm text-foreground truncate">{item.title}</p>
          <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
          <button className="opacity-0 group-hover:opacity-100 transition-opacity mt-2">
            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
          </button>
        </div>
      ))}
    </div>
  )
}
