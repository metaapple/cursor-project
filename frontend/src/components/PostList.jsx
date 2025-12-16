import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getPosts, deletePost } from '../api/boardApi'
import './PostList.css'

function PostList() {
  const [posts, setPosts] = useState([])
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 })
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchPosts()
  }, [pagination.page])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      const data = await getPosts(pagination.page, 10)
      setPosts(data.posts)
      setPagination(data.pagination)
    } catch (error) {
      console.error('게시글 목록 조회 실패:', error)
      alert('게시글 목록을 불러오는데 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return
    }

    try {
      await deletePost(id)
      alert('게시글이 삭제되었습니다.')
      fetchPosts()
    } catch (error) {
      console.error('게시글 삭제 실패:', error)
      alert('게시글 삭제에 실패했습니다.')
    }
  }

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }))
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div className="post-list">
      <div className="post-list-header">
        <h2>게시글 목록</h2>
        <Link to="/posts/new" className="btn btn-primary">
          글쓰기
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <p>게시글이 없습니다.</p>
          <Link to="/posts/new" className="btn btn-primary">
            첫 게시글 작성하기
          </Link>
        </div>
      ) : (
        <>
          <div className="posts">
            {posts.map(post => (
              <Link 
                key={post.id} 
                to={`/posts/${post.id}`}
                className="post-item"
              >
                <div className="post-item-content">
                  <h3>{post.title}</h3>
                  <p className="post-meta">
                    작성자: {post.author} | 
                    작성일: {new Date(post.created_at).toLocaleString('ko-KR')}
                  </p>
                  <p className="post-preview">
                    {post.content.length > 100 
                      ? post.content.substring(0, 100) + '...' 
                      : post.content}
                  </p>
                </div>
                <div className="post-item-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={(e) => {
                      e.preventDefault()
                      navigate(`/posts/${post.id}/edit`)
                    }}
                  >
                    수정
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={(e) => handleDelete(post.id, e)}
                  >
                    삭제
                  </button>
                </div>
              </Link>
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="pagination">
              <button
                className="btn btn-secondary"
                disabled={pagination.page === 1}
                onClick={() => handlePageChange(pagination.page - 1)}
              >
                이전
              </button>
              <span className="page-info">
                {pagination.page} / {pagination.totalPages}
              </span>
              <button
                className="btn btn-secondary"
                disabled={pagination.page === pagination.totalPages}
                onClick={() => handlePageChange(pagination.page + 1)}
              >
                다음
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default PostList

