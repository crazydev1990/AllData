module.exports = (error, req, res, next) => {
  console.log(error.message);

  let status = error.status || 500;

  if (error.name === "ValidationError") {
    status = 400;
  }

  if (error.name === "CastError") {
    status = 400;
  }

  if (error.name === "MulterError") {
    status = 400;
  }

  res.status(status).json({
    success: false,
    message: error.message || "Something went wrong"
  });
};
