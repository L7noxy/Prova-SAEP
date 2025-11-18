async function connectToDatabase() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Conectado ao banco de dados")
    }, 1000)
  })
}

module.exports = { connectToDatabase }