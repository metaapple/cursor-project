import { Routes, Route, Link } from 'react-router-dom'
import PostList from './components/PostList'
import PostDetail from './components/PostDetail'
import PostCreate from './components/PostCreate'
import PostEdit from './components/PostEdit'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">
            <h1>게시판</h1>
          </Link>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/posts/new" element={<PostCreate />} />
          <Route path="/posts/:id/edit" element={<PostEdit />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

