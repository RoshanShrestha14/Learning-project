class ExpressError extends Error {
  constructor(status, message) {
    super(message); // sets the error message correctly
    this.status = status; // custom status code
    this.name = "ExpressError"; // optional, for cleaner logs
  }
}

module.exports = ExpressError;
