// AI-generated tests: check the MovieTracker API without connecting to MongoDB.
const request = require("supertest");
const { app, Movie } = require("../server");

const movieId = "507f1f77bcf86cd799439011";
const movie = {
  _id: movieId,
  title: "Arrival",
  genre: "Science Fiction",
  watched: false,
  rating: 0,
};

afterEach(() => {
  jest.restoreAllMocks();
});

test("adds a movie", async () => {
  jest.spyOn(Movie, "create").mockResolvedValue(movie);

  const response = await request(app)
    .post("/api/movies")
    .send({ title: "Arrival", genre: "Science Fiction" });

  expect(response.status).toBe(201);
  expect(response.body.title).toBe("Arrival");
  expect(Movie.create).toHaveBeenCalledWith({
    title: "Arrival",
    genre: "Science Fiction",
  });
});

test("retrieves saved movies", async () => {
  const sort = jest.fn().mockResolvedValue([movie]);
  jest.spyOn(Movie, "find").mockReturnValue({ sort });

  const response = await request(app).get("/api/movies");

  expect(response.status).toBe(200);
  expect(response.body).toEqual([movie]);
  expect(sort).toHaveBeenCalledWith({ _id: -1 });
});

test("updates a movie's watched status and rating", async () => {
  const updatedMovie = { ...movie, watched: true, rating: 5 };
  jest.spyOn(Movie, "findByIdAndUpdate").mockResolvedValue(updatedMovie);

  const response = await request(app)
    .put(`/api/movies/${movieId}`)
    .send({ watched: true, rating: 5 });

  expect(response.status).toBe(200);
  expect(response.body.watched).toBe(true);
  expect(response.body.rating).toBe(5);
  expect(Movie.findByIdAndUpdate).toHaveBeenCalledWith(
    movieId,
    { watched: true, rating: 5 },
    { new: true, runValidators: true },
  );
});

test("deletes a movie", async () => {
  jest.spyOn(Movie, "findByIdAndDelete").mockResolvedValue(movie);

  const response = await request(app).delete(`/api/movies/${movieId}`);

  expect(response.status).toBe(204);
  expect(Movie.findByIdAndDelete).toHaveBeenCalledWith(movieId);
});

test("rejects a movie without a title", async () => {
  const createMovie = jest.spyOn(Movie, "create");

  const response = await request(app)
    .post("/api/movies")
    .send({ genre: "Science Fiction" });

  expect(response.status).toBe(400);
  expect(response.body.message).toBe("Title and genre are required.");
  expect(createMovie).not.toHaveBeenCalled();
});
