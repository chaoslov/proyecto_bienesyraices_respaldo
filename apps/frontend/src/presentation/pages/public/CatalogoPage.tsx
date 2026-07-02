import { useEffect } from 'react'
import { usePropiedadStore } from '@/application/store/propiedadStore'
import { useFiltros } from '@/application/hooks/useFiltros'
import { PropiedadCard } from '@/presentation/components/shared/PropiedadCard'
import { Filtros } from '@/presentation/components/shared/Filtros'
import { propiedadesMock } from '@/infrastructure/mocks/propiedadesMock'

export const CatalogoPage = () => {
  const { propiedades, setPropiedades, loading } = usePropiedadStore()
  const { resultados } = useFiltros()

  useEffect(() => {
    if (propiedades.length === 0) {
      setPropiedades(propiedadesMock)
    }
  }, [propiedades.length, setPropiedades])

  useEffect(() => {
    usePropiedadStore.getState().limpiarFiltros()
  }, [])

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold mb-6 text-[#2C3E50]">Catálogo de Propiedades</h1>
      <p className="text-gray-600 mb-6">
        {resultados.length} propiedades encontradas
      </p>

      <Filtros />

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin h-12 w-12 border-4 border-[#2C3E50] border-t-transparent rounded-full" />
        </div>
      ) : resultados.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No se encontraron propiedades con los filtros seleccionados.</p>
          <p className="text-sm text-gray-400">Prueba ajustando los filtros de búsqueda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resultados.map((prop) => (
            <PropiedadCard key={prop.id} propiedad={prop} />
          ))}
        </div>
      )}
    </div>
  )
}