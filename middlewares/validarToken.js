import jwt from 'jsonwebtoken'

const SECRET_KEY = 'mi_clave_secreta_1234'

function validarToken(req, res, next) {
  const authHeader = req.headers['authorization']

  if (!authHeader) {
    return res.status(403).send('Token requerido')
  }

  const token = authHeader.split(' ')[1]

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(401).send('Token inválido')

    req.usuario = decoded
    next()
  })
}

export default validarToken