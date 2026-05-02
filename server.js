import express from 'express'
import fs from 'fs'
import path from 'path'
import db from './models/db.js'
import './models/model_peliculas.js'
import rutaPeliculas from './routes/ruta-peliculas.js'
import rutaLogin from './routes/ruta-login.js'
import validarToken from './middlewares/validarToken.js'

const port = 3000

// Logger: guarda cada petición en log.txt
const logger = (req, res, next) => {
    const log = `${new Date().toLocaleString()} - ${req.method} en ${req.url}\n`
    const ruta = path.join(import.meta.dirname, 'log.txt')

    fs.writeFileSync(ruta, log, { flag: 'a' })

    next()
}

const app = express()

// Middleware para JSON
app.use(express.json())

// Middleware Logger global
app.use(logger)

// Ruta pública para autenticación (genera JWT)
app.use('/login', rutaLogin)

// Rutas protegidas con token
app.use('/peliculas', validarToken, rutaPeliculas)

// Ruta raíz opcional
app.get('/', (req, res) => {
    res.send('API RESTful de Peliculas con JWT funcionando')
})

// Sincronizar base de datos SQLite
await db.sync()

// Iniciar servidor
app.listen(port, () => {
    console.log('Servicio iniciado en puerto', port)
})