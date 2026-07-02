import { create } from 'zustand'
import { Propiedad } from '@/domain/entities/Propiedad'

interface Filtros {
  tipoTransaccion?: 'venta' | 'alquiler'
  tipoInmueble?: string
  precioMin?: number
  precioMax?: number
  habitaciones?: number
  ciudad?: string
  busqueda?: string
}

interface PropiedadState {
  propiedades: Propiedad[]
  filtros: Filtros
  loading: boolean
  setPropiedades: (props: Propiedad[]) => void
  setFiltros: (filtros: Partial<Filtros>) => void
  aplicarFiltros: () => Propiedad[]
  limpiarFiltros: () => void
}

export const usePropiedadStore = create<PropiedadState>((set, get) => ({
  propiedades: [],
  filtros: {},
  loading: false,

  setPropiedades: (propiedades) => set({ propiedades }),

  setFiltros: (nuevosFiltros) =>
    set((state) => ({
      filtros: { ...state.filtros, ...nuevosFiltros },
    })),

  aplicarFiltros: () => {
    const { propiedades, filtros } = get()
    return propiedades.filter((prop) => {
      if (filtros.tipoTransaccion && prop.tipoTransaccion !== filtros.tipoTransaccion)
        return false
      if (filtros.tipoInmueble && prop.tipoInmueble !== filtros.tipoInmueble)
        return false
      if (filtros.precioMin && prop.precio < filtros.precioMin) return false
      if (filtros.precioMax && prop.precio > filtros.precioMax) return false
      if (filtros.habitaciones && prop.habitaciones < filtros.habitaciones)
        return false
      if (filtros.ciudad && prop.ubicacion.ciudad !== filtros.ciudad)
        return false
      if (filtros.busqueda) {
        const term = filtros.busqueda.toLowerCase()
        const titulo = prop.titulo.toLowerCase()
        const desc = prop.descripcion.toLowerCase()
        if (!titulo.includes(term) && !desc.includes(term)) return false
      }
      return true
    })
  },

  limpiarFiltros: () => set({ filtros: {} }),
}))