import app from "./app.js";
import cvRoutes from "./routes/cv.route.js";

app.use("/api/cv", cvRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
