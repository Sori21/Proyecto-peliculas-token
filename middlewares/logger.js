import fs from 'fs'

function logger(req, res, next) {
  const mensaje = `${new Date().toISOString()} - ${req.method} ${req.url}\n`

  fs.appendFileSync('log.txt', mensaje)

  console.log(mensaje)

  next()
}

export default logger