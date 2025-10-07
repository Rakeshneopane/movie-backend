const express = require("express");
const app = express();
const cors = require("cors");
const PORT = 3000;

const { initialiseDatabase } = require("./db/db.connect");
const Movie = require("./models/movies.models")

app.use(cors());
app.use(express.json());

initialiseDatabase();

app.listen(PORT, ()=>{
    console.log(`Server is running in port:`, PORT);
});

// const newMovie = {
//     title: "New Movie",
//     releaseYear: 2023,
//     genre: ["Action", "Drama"],
//     director: "Aditya Kapoor",
//     actors: ["Actor1", "Actor2"],
//     language: "Hindi",
//     country: "India",
//     rating: 6.1,
//     plot: "A young man and woman fall in love on a Europe trip.",
//     awards: "IFA Filmfare Awards",
//     posterUrl: "https://example.com/poster1.jpg",
//     trailerUrl: "https://example.com/trailer1.mp4"
// }

async function createMovie(newMovie){
try {
    const movie = new Movie(newMovie);
    const saveMovie = await movie.save();
    return (saveMovie);
} catch (error) {
    throw error;
}
}
//  createMovie(newMovie);


app.post("/movies", async(req,res)=>{
    
    try {
        const savedMovie = await createMovie(req.body);
        res.status(201).json({message: "Movie added successfully", movie: savedMovie});
    } catch (error) {
        res.status(500).json({error : "failed to add movies"});
    }
})
//find a movie with a title

async function readMovieByTitle(movieTitle){
try {
    const movie = await Movie.findOne({title: movieTitle});
    return (movie);
} catch (error) {
    throw error;
    
}

}

app.get("/movies/:title", async (req,res)=>{
    try {
        const movie = await readMovieByTitle(req.params.title);
       
        if(movie){
            res.json(movie);
        }
        else{
            res.status(404).json({error: "Movie not found."});  
        }
    } catch (error) {
         res.status(500).json({error: "Failed to fetch movie."});      
    }
})

// Get all the movies in the database.

async function readAllMovies() {
    try {
        const allMovies = await Movie.find();
        return (allMovies);
    } catch (error) {
        throw error;
    }
}

// readAllMovies();

app.get("/movies", async (req,res)=>{
    try {
        const movies = await readAllMovies();
        if(movies.length != 0){
            res.json(movies);
        }
        else{
            res.status(404).json({error: "No movies found."});
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch movie."});         
    }
});

//Find movie by director

async function readMovieByDirector(directorName) {
    try {
        const movieByDirector = await Movie.find({director: directorName});
        return (movieByDirector);
        
    } catch (error) {
        throw error;
    }
    
}

// readMovieByDirector("Kabir Khan");
app.get("/movies/director/:directorName", async(req,res)=>{
    try {
        const movies = await readMovieByDirector(req.params.directorName);
        if(movies.length !=0){
            res.json(movies);
        }
        else{
            res.status(404).json({error: "No movies found."})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch movie."});  
    }
});
 
//read movies by genre


async function readMovieByGenre(genre) {
    try {
        const movieByGenre = await Movie.find({genre: genre});
        return (movieByGenre);
        
    } catch (error) {
        throw error;
    }  
};

app.get("/movies/genre/:genreName",async (req,res)=>{
    try {
        const movies = await readMovieByGenre(req.params.genreName);
        if(movies != 0){
            res.json(movies);
        }
        else{
             res.status(404).json({error: "No movies found."});
        }
    } catch (error) {
       res.status(500).json({error: "Failed to fetch movie."});  
    }
})

//Find movide by Id and update its rating.

async function updateMovie(movieId, dataToUpdate) {
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(movieId, dataToUpdate,{new: true});
        return updatedMovie;
        
    } catch (error) {
        console.log("Error in updating Movie rating", error);
        
    } 
}
// updateMovie("68d29a84168e6605d52ac616", {releaseYear: 2002})
app.post("/movies/:movieId", async (req,res)=>{
    try {
        const updatedMovie = await updateMovie(req.params.movieId, req.body);
        if(updatedMovie){
            res.status(200).json({message: "Movie updated successfully.", updatedMovie: updatedMovie})
        }
        else{
            res.status(404).json({message: "Movie not found."})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to update movie."});  
    }
})

//find one data and update its value

async function updateMovieDetail(movieTitle, dataToUpdate) {
    try {
        const updatedMovie = await Movie.findOneAndUpdate({title: movieTitle},dataToUpdate,{new: true});
        console.log(updatedMovie);
        
    }
        catch(error){
        console.log("Error in changing data:", error);
        
    }
    
}

// updateMovieDetail("Kabhi Khushi Kabhie Gham",{releaseYear: 2001})

async function deleteMovie(movieId) {

    try {
        const deleteMovie = await Movie.findByIdAndDelete(movieId);
        return deleteMovie;
    } catch (error) {
        console.log("Error in Deleting Movie", error);
        
    }    
};

app.delete("/movies/:movieId", async (req,res)=>{
    try {
        const deletedMovie = await deleteMovie(req.params.movieId);
        res.status(200).json({message : "Movie delete sucessfully", movie: deletedMovie})
    } catch (error) {
        res.status(500).json({error: "Failed to delete movie"});
    }
})

// deleteMovie("68d4ccb482606dda3edda44d");

async function deleteMovieFromDb(movieTitle) {
    try {
        const deleteMovie = await Movie.findOneAndDelete({title: movieTitle});
        console.log("This movie was deleted: ",deleteMovie);
        
    } catch (error) {
        console.log("Error in Deleting Movie", error);
    }
}

// deleteMovieFromDb("Dilwale Dulhania Le Jayenge");
