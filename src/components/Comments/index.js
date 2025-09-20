import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import ListItems from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {
    commentList: [],
    nameInput: '',
    commentInput: '',
  }

  onName = event => {
    this.setState({nameInput: event.target.value})
  }

  onComment = event => {
    this.setState({commentInput: event.target.value})
  }

  addComment = event => {
    event.preventDefault()
    const {nameInput, commentInput} = this.state

    if (nameInput !== '' && commentInput !== '') {
      const bgClassnames =
        initialContainerBackgroundClassNames[
          Math.floor(
            Math.random() * initialContainerBackgroundClassNames.length,
          )
        ]

      const newComment = {
        id: uuidv4(),
        name: nameInput,
        comment: commentInput,
        isLiked: false,
        date: new Date(),
        initialClassName: bgClassnames,
      }

      this.setState(prev => ({
        commentList: [...prev.commentList, newComment],
        nameInput: '',
        commentInput: '',
      }))
    }
  }

  toogleLike = id => {
    this.setState(prev => ({
      commentList: prev.commentList.map(each =>
        each.id === id ? {...each, isLiked: !each.isLiked} : each,
      ),
    }))
  }

  deleteComment = id => {
    this.setState(prev => ({
      commentList: prev.commentList.filter(each => each.id !== id),
    }))
  }

  render() {
    const {commentList, nameInput, commentInput} = this.state

    return (
      <div className="bg-container">
        <div className="card">
          <h1 className="heading">Comments</h1>
          <div className="input-card">
            <form className="form-tab" onSubmit={this.addComment}>
              <p className="sub-heading">
                Say something about 4.0 Technologies
              </p>
              <input
                type="search"
                placeholder="Your Name"
                className="search-bar"
                onChange={this.onName}
                value={nameInput}
              />
              <br />
              <textarea
                rows="6"
                cols="40"
                placeholder="Your Comment"
                className="text-bar"
                onChange={this.onComment}
                value={commentInput}
              />

              <button className="btn" type="submit">
                Add Comment
              </button>
            </form>

            <div className="img-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
                alt="comments"
                className="bg-img"
              />
            </div>
          </div>
          <hr className="line" />
          <div className="comment-count">
            <div className="comment-box">{commentList.length}</div>
            <p className="name">Comments</p>
          </div>
          <ul className="commentslist">
            {commentList.map(each => (
              <ListItems
                key={each.id}
                commentDetails={each}
                togglelike={this.toogleLike}
                deletecomment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default Comments
