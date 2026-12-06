// Usage:  npm run seed            -> adds sample books (and a demo user with a few reviews) if the DB has no books
//         npm run seed -- --reset -> wipes books, reviews and users first, then reseeds
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Book from './models/Book.js';
import User from './models/User.js';
import Review from './models/Review.js';

dotenv.config();

const cover = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;

const books = [
  { title: 'Atomic Habits', author: 'James Clear', genre: 'Self-help', year: 2018, coverUrl: cover('9780735211292'), description: 'A practical guide to building good habits and breaking bad ones through small, consistent changes.' },
  { title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction', year: 1988, coverUrl: cover('9780062315007'), description: 'A shepherd boy travels in search of treasure and learns to listen to his heart.' },
  { title: 'Deep Work', author: 'Cal Newport', genre: 'Productivity', year: 2016, coverUrl: cover('9781455586691'), description: 'Rules for focused success in a distracted world.' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'History', year: 2011, coverUrl: cover('9780062316097'), description: 'A brief history of humankind, from the Stone Age to the present.' },
  { title: '1984', author: 'George Orwell', genre: 'Fiction', year: 1949, coverUrl: cover('9780451524935'), description: 'A dystopian novel about surveillance, propaganda and the loss of truth.' },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Fiction', year: 1960, coverUrl: cover('9780061120084'), description: 'A young girl watches her father defend a Black man accused of a crime in the American South.' },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt, David Thomas', genre: 'Technology', year: 2019, coverUrl: cover('9780135957059'), description: 'Timeless advice on becoming a more effective and adaptable software developer.' },
  { title: 'Clean Code', author: 'Robert C. Martin', genre: 'Technology', year: 2008, coverUrl: cover('9780132350884'), description: 'A handbook of agile software craftsmanship focused on writing readable code.' },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', year: 1937, coverUrl: cover('9780547928227'), description: 'Bilbo Baggins is swept into an adventure to help a company of dwarves reclaim their treasure.' },
  { title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Classic', year: 1813, coverUrl: cover('9780141439518'), description: 'Elizabeth Bennet navigates manners, morality and love in Regency England.' },
  { title: 'Educated', author: 'Tara Westover', genre: 'Memoir', year: 2018, coverUrl: cover('9780399590504'), description: 'A memoir about growing up in a survivalist family and the pursuit of education.' },
  { title: 'Dune', author: 'Frank Herbert', genre: 'Science Fiction', year: 1965, coverUrl: cover('9780441013593'), description: 'Politics, religion and ecology collide on the desert planet Arrakis.' }
];

const demoReviews = [
  [0, 5, 'Changed how I think about routines. Easy to apply.'],
  [0, 4, 'Great ideas, slightly repetitive in the middle.'],
  [1, 4, 'A short, inspiring read.'],
  [2, 5, 'Excellent strategies for focused work.'],
  [4, 5, 'Still unsettlingly relevant.'],
  [6, 5, 'A must-read for every developer.'],
  [11, 5, 'A sci-fi masterpiece.']
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bookreviews');

  if (process.argv.includes('--reset')) {
    await Promise.all([Book.deleteMany({}), Review.deleteMany({}), User.deleteMany({})]);
    console.log('Cleared books, reviews and users');
  }

  if (await Book.countDocuments()) {
    console.log('Books already exist. Run with --reset to reseed from scratch.');
    return;
  }

  const created = await Book.insertMany(books);
  console.log(`Inserted ${created.length} books`);

  // Two demo accounts so average ratings show up straight away
  const hash = await bcrypt.hash('demo1234', 10);
  const [demo, reader] = await User.create([
    { name: 'Demo User', email: 'demo@bookreview.com', password: hash },
    { name: 'Sample Reader', email: 'reader@bookreview.com', password: hash }
  ]);
  const seen = new Set();
  const reviews = demoReviews.map(([i, rating, comment]) => {
    const user = seen.has(i) ? reader : demo; // second review of the same book comes from the other user
    seen.add(i);
    return { bookId: created[i]._id, userId: user._id, rating, comment };
  });
  await Review.insertMany(reviews);
  console.log('Demo login -> demo@bookreview.com / demo1234');
};

run()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
