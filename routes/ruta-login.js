import express from 'express'
import jwt from 'jsonwebtoken'

const router = express.Router()

const SECRET_KEY = 'mi_clave_secreta_1234'

router.post('/', (req, res) => {
  const { usuario, password } = req.body

  // Usuario de prueba
  if (usuario === 'admin' && password === '1234') {
    const token = jwt.sign(
      { usuario: usuario },
      SECRET_KEY,
      { expiresIn: '1h' }
    )

    res.json({ token })
  } else {
    res.status(401).send('Credenciales incorrectas')
  }
})

export default router