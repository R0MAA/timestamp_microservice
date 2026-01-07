"use strict";

module.exports = function (app) {

  app.get("/api/:date?", (req, res) => {
    let dateParam = req.params.date;

    let date;

    // If no date is provided, use current date
    if (!dateParam) {
      date = new Date();
    } 
    // If numeric string, treat as UNIX timestamp
    else if (!isNaN(dateParam)) {
      date = new Date(parseInt(dateParam));
    } 
    // Otherwise, parse date string
    else {
      date = new Date(dateParam);
    }

    // Invalid date
    if (date.toString() === "Invalid Date") {
      return res.json({ error: "Invalid Date" });
    }

    res.json({
      unix: date.getTime(),
      utc: date.toUTCString()
    });
  });

};
