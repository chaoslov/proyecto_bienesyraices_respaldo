import { useParams, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { usePropiedadStore } from '@/application/store/propiedadStore'
import { Button } from '@/presentation/components/ui/Botones'
import { propiedadesMock } from '@/infrastructure/mocks/propiedadesMock'

export const DetallePage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { propiedades, setPropiedades } = usePropiedadStore()
  
  const propiedad = propiedades.find((p) => p.id === id)

  useEffect(() => {
    if (propiedades.length === 0) {
      setPropiedades(propiedadesMock)
    }
  }, [propiedades.length, setPropiedades])

  if (!propiedad) {
    return (
      <div className="container-custom py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-700">Propiedad no encontrada</h2>
        <Button className="mt-4" onClick={() => navigate('/propiedades')}>
          Volver al catálogo
        </Button>
      </div>
    )
  }

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-EC', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(precio)
  }

  return (
    <div className="container-custom py-8">
      <div className="rounded-lg overflow-hidden mb-6">
        <img
          src={propiedad.imagenes[0] || 'https://picsum.photos/seed/default/1200/600'}
          alt={propiedad.titulo}
          className="w-full h-[400px] object-cover"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-[#2C3E50]">{propiedad.titulo}</h1>
          <p className="text-[#2C3E50] text-2xl font-bold mt-2">{formatearPrecio(propiedad.precio)}</p>
          <p className="text-gray-600 mt-2">
            {propiedad.ubicacion.direccion}, {propiedad.ubicacion.ciudad}
          </p>
          
          <div className="flex gap-4 mt-4 text-sm">
            <span className="bg-gray-100 px-3 py-1 rounded">{propiedad.habitaciones} hab.</span>
            <span className="bg-gray-100 px-3 py-1 rounded">{propiedad.banos} baños</span>
            <span className="bg-gray-100 px-3 py-1 rounded">{propiedad.areaTotal} m²</span>
            <span className="bg-gray-100 px-3 py-1 rounded capitalize">{propiedad.tipoTransaccion}</span>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-bold text-[#2C3E50] mb-2">Descripción</h3>
            <p className="text-gray-700">{propiedad.descripcion}</p>
          </div>

          {propiedad.imagenes.length > 1 && (
            <div className="mt-6">
              <h4 className="font-bold mb-2 text-[#2C3E50]">Galería</h4>
              <div className="grid grid-cols-4 gap-2">
                {propiedad.imagenes.slice(1, 5).map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Imagen ${idx + 2}`}
                    className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-80 transition"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-gray-50 p-6 rounded-lg shadow-md h-fit sticky top-20">
          <h3 className="text-xl font-bold text-[#2C3E50] mb-4">Contactar Asesor</h3>
          <p className="text-sm text-gray-600 mb-4">
            ¿Te interesa esta propiedad? Completa el formulario y el asesor se pondrá en contacto contigo.
          </p>

          <form className="space-y-3">
            <input
              type="text"
              placeholder="Tu nombre"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C47B4A]"
            />
            <input
              type="email"
              placeholder="Tu correo"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C47B4A]"
            />
            <input
              type="tel"
              placeholder="Tu teléfono"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C47B4A]"
            />
            <textarea
              placeholder="Mensaje..."
              rows={3}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C47B4A]"
              defaultValue={`Consulto sobre: ${propiedad.titulo}`}
            />
            <Button variant="primary" className="w-full">
              Enviar mensaje
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}