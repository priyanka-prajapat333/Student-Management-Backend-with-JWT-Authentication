const loggerMiddleware = (req, res, next) => {
  console.log("Request Method:", req.method);
  console.log("Request URL:", req.url);
  console.log("Request Time:", new Date().toISOString());

  next();
};

module.exports = loggerMiddleware;