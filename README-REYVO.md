# REYVO — Experiencia automotriz

Proyecto Next.js 14 basado en el ZIP original `car-main`.

## Qué se adaptó
- Identidad de marca VELOX -> REYVO.
- Metadatos y lenguaje principal en español.
- Paleta de acento dorado/rojo/morado adaptada a azul noche y cian.
- Las tres secuencias cinematográficas se conservan: automóvil, moto e hypercar.
- Los 720 fotogramas se optimizaron y pasaron a WebP para reducir transferencia.
- Se mantienen GSAP + ScrollTrigger y el renderizado de secuencias en canvas.

## Desarrollo
Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

## Rutas
- `/` — Inicio REYVO
- `/car` — Secuencia del automóvil GT-X
- `/moto` — Secuencia de motocicleta RS1
- `/legend` — Secuencia hypercar LX1

## Nota
GT-X, RS1, LX1 y sus especificaciones pertenecen al concepto creativo incluido en el ZIP; no se presentan como modelos comerciales verificados.
