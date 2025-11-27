"use client"

import { useState } from "react"
import LoginForm from "@/components/auth/login-form"
import { AuthProvider } from "@/contexts/auth-context"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)

  const handleLoginSuccess = (user: any) => {
    setCurrentUser(user)
    setIsAuthenticated(true)
  }

  if (isAuthenticated && currentUser) {
    return (
      <AuthProvider user={currentUser}>
        <Dashboard
          user={currentUser}
          onLogout={() => {
            setIsAuthenticated(false)
            setCurrentUser(null)
          }}
        />
      </AuthProvider>
    )
  }

  return <LoginForm onLoginSuccess={handleLoginSuccess} />
}

function Dashboard({ user, onLogout }: any) {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-950 text-white shadow-2xl border-r-4 border-orange-500">
        <div className="p-6 border-b border-orange-500 border-opacity-30">
          <div className="flex items-center gap-2 mb-1">
            {/* <span className="text-2xl">🔥</span> */}
            <img
            src='/Logo.png'
            className="card-img-top"
            alt='Apparta'
            style={{ height: '32px', objectFit: 'cover', width: '32px' }}
            />
            <h1 className="text-2xl font-bold text-transparent bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text">
              Apparta
            </h1>
          </div>
          <p className="text-sm text-gray-400 mt-1">Gestión de Restaurante</p>
        </div>
        <nav className="mt-6">
          {[
            { id: "overview", label: "Dashboard", icon: "📊" },
            { id: "mesas", label: "Mesas", icon: "🪑" },
            { id: "reservas", label: "Reservas", icon: "📅" },
            { id: "perfil", label: "Mi Perfil", icon: "👤" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-6 py-3 transition-all font-medium ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-orange-600 to-orange-500 text-white border-l-4 border-yellow-400 shadow-lg"
                  : "hover:bg-gray-800 text-gray-100"
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 w-64 p-6 border-t border-gray-700 bg-gradient-to-t from-gray-950 to-transparent">
          <button
            onClick={onLogout}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-2 rounded-lg transition-all transform hover:scale-105"
          >
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white shadow-md border-b-4 border-orange-500">
          <div className="px-8 py-4 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              {activeTab === "overview" && "Dashboard"}
              {activeTab === "mesas" && "Gestión de Mesas"}
              {activeTab === "reservas" && "Gestión de Reservas"}
              {activeTab === "perfil" && "Mi Perfil"}
            </h2>
            <div className="text-sm text-gray-600 font-semibold">Bienvenido, {user.name}</div>
          </div>
        </header>

        <div className="p-8 bg-gray-50 min-h-full">
          {activeTab === "overview" && <DashboardOverview user={user} />}
          {activeTab === "mesas" && <MesasManagement />}
          {activeTab === "reservas" && <ReservasManagement />}
          {activeTab === "perfil" && <UserProfile user={user} />}
        </div>
      </main>
    </div>
  )
}

function DashboardOverview({ user }: any) {
  /* Updated stat cards with vibrant gradient colors from logo */
  const stats = [
    { label: "Reservas Hoy", value: "8", gradient: "from-orange-500 to-orange-600" },
    { label: "Mesas Disponibles", value: "12", gradient: "from-green-500 to-green-600" },
    { label: "Clientes Este Mes", value: "234", gradient: "from-gray-700 to-gray-800" },
    { label: "Ingresos Estimados", value: "$4,500", gradient: "from-yellow-500 to-orange-600" },
  ]

  return (
    <div>
      <h3 className="text-2xl font-bold mb-6 text-gray-800">Resumen del Negocio</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`bg-gradient-to-br ${stat.gradient} text-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105`}
          >
            <p className="text-sm opacity-90 font-medium">{stat.label}</p>
            <p className="text-4xl font-bold mt-3">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentReservations />
        <UpcomingEvents />
      </div>
    </div>
  )
}

function RecentReservations() {
  const reservations = [
    { id: 1, name: "Juan García", time: "19:30", guests: 4 },
    { id: 2, name: "María López", time: "20:00", guests: 2 },
    { id: 3, name: "Carlos Rodríguez", time: "20:30", guests: 6 },
  ]

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-orange-500">
      <h3 className="text-lg font-bold text-orange-600 mb-4 flex items-center gap-2">
        <span>📋</span>Reservas Recientes
      </h3>
      <div className="space-y-3">
        {reservations.map((res) => (
          <div
            key={res.id}
            className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-b-0 hover:bg-orange-50 px-2 py-1 rounded transition-colors"
          >
            <div>
              <p className="font-semibold text-gray-800">{res.name}</p>
              <p className="text-sm text-gray-500">{res.guests} personas</p>
            </div>
            <span className="text-orange-600 font-bold text-lg">{res.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function UpcomingEvents() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-yellow-500">
      <h3 className="text-lg font-bold text-yellow-600 mb-4 flex items-center gap-2">
        <span>📅</span>Eventos Próximos
      </h3>
      <div className="space-y-3">
        <div className="p-3 bg-gradient-to-r from-orange-50 to-yellow-50 border-l-4 border-orange-500 rounded hover:shadow-md transition-shadow">
          <p className="font-semibold text-gray-800">Cierre de Mesas</p>
          <p className="text-sm text-gray-600">Mañana a las 23:00</p>
        </div>
        <div className="p-3 bg-gradient-to-r from-orange-50 to-yellow-50 border-l-4 border-yellow-500 rounded hover:shadow-md transition-shadow">
          <p className="font-semibold text-gray-800">Inventario Semanal</p>
          <p className="text-sm text-gray-600">Lunes a las 10:00</p>
        </div>
      </div>
    </div>
  )
}

function MesasManagement() {
  const [mesas, setMesas] = useState([
    { id: 1, number: 1, capacity: 2, status: "available" },
    { id: 2, number: 2, capacity: 4, status: "occupied" },
    { id: 3, number: 3, capacity: 4, status: "available" },
    { id: 4, number: 4, capacity: 6, status: "reserved" },
    { id: 5, number: 5, capacity: 2, status: "available" },
    { id: 6, number: 6, capacity: 8, status: "occupied" },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-gradient-to-br from-green-500 to-green-600"
      case "occupied":
        return "bg-gradient-to-br from-red-500 to-red-600"
      case "reserved":
        return "bg-gradient-to-br from-orange-500 to-yellow-500"
      default:
        return "bg-gradient-to-br from-gray-400 to-gray-500"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "available":
        return "Disponible"
      case "occupied":
        return "Ocupada"
      case "reserved":
        return "Reservada"
      default:
        return "Desconocido"
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Mesas del Restaurante</h3>
        <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg">
          + Agregar Mesa
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {mesas.map((mesa) => (
          <div
            key={mesa.id}
            className={`${getStatusColor(mesa.status)} text-white rounded-xl p-6 text-center cursor-pointer hover:shadow-2xl transition-all transform hover:scale-110`}
          >
            <p className="text-4xl font-bold">🪑</p>
            <p className="text-2xl font-bold mt-2">Mesa {mesa.number}</p>
            <p className="text-sm mt-2 font-medium">{mesa.capacity} personas</p>
            <p className="text-xs mt-2 opacity-90 font-semibold">{getStatusLabel(mesa.status)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ReservasManagement() {
  const [reservas, setReservas] = useState([
    {
      id: 1,
      name: "Juan García",
      email: "juan@example.com",
      date: "2024-12-20",
      time: "19:30",
      guests: 4,
      table: 1,
      status: "confirmed",
    },
    {
      id: 2,
      name: "María López",
      email: "maria@example.com",
      date: "2024-12-20",
      time: "20:00",
      guests: 2,
      table: 3,
      status: "confirmed",
    },
    {
      id: 3,
      name: "Carlos Rodríguez",
      email: "carlos@example.com",
      date: "2024-12-21",
      time: "20:30",
      guests: 6,
      table: 4,
      status: "pending",
    },
  ])

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Reservas</h3>
        <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg">
          + Nueva Reserva
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden border-t-4 border-orange-500">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
            <tr>
              <th className="px-6 py-4 text-left font-bold">Cliente</th>
              <th className="px-6 py-4 text-left font-bold">Fecha</th>
              <th className="px-6 py-4 text-left font-bold">Hora</th>
              <th className="px-6 py-4 text-left font-bold">Personas</th>
              <th className="px-6 py-4 text-left font-bold">Mesa</th>
              <th className="px-6 py-4 text-left font-bold">Estado</th>
              <th className="px-6 py-4 text-left font-bold">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {reservas.map((reserva, idx) => (
              <tr
                key={reserva.id}
                className={`hover:bg-orange-50 transition-colors ${idx % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
              >
                <td className="px-6 py-4">
                  <p className="font-semibold text-gray-800">{reserva.name}</p>
                  <p className="text-sm text-gray-500">{reserva.email}</p>
                </td>
                <td className="px-6 py-4 text-gray-700 font-medium">{reserva.date}</td>
                <td className="px-6 py-4 text-gray-700 font-medium">{reserva.time}</td>
                <td className="px-6 py-4 text-gray-700 font-medium">{reserva.guests}</td>
                <td className="px-6 py-4 text-gray-700 font-medium">Mesa {reserva.table}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      reserva.status === "confirmed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {reserva.status === "confirmed" ? "Confirmada" : "Pendiente"}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm space-x-2 font-medium">
                  <button className="text-orange-600 hover:text-orange-800 font-bold hover:underline">Editar</button>
                  <button className="text-red-600 hover:text-red-800 font-bold hover:underline">Cancelar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function UserProfile({ user }: any) {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div>
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl border-t-4 border-orange-500">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Mi Perfil</h3>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-lg font-semibold transition-all transform hover:scale-105"
          >
            {isEditing ? "Guardar" : "Editar"}
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Nombre</label>
            <input
              type="text"
              defaultValue={user.name}
              disabled={!isEditing}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 disabled:bg-gray-100 text-gray-800 font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              defaultValue={user.email}
              disabled={!isEditing}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 disabled:bg-gray-100 text-gray-800 font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Teléfono</label>
            <input
              type="tel"
              defaultValue="+37 300000000"
              disabled={!isEditing}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 disabled:bg-gray-100 text-gray-800 font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Restaurante</label>
            <input
              type="text"
              defaultValue="Mi Restaurante Gourmet"
              disabled={!isEditing}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 disabled:bg-gray-100 text-gray-800 font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Rol</label>
            <input
              type="text"
              defaultValue="Administrador"
              disabled
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 bg-gray-100 text-gray-800 font-medium"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
