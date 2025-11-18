const logger = (req, res, next) => {
  console.log(`[${new Date().toLocaleString('tr-TR')}] ${req.method} isteği geldi: ${req.path}`);
  next();
};

module.exports = logger;