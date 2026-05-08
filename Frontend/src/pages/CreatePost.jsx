import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"

function CreatePost() {
    const navigate = useNavigate()
    const handleData = async(e) => {
        e.preventDefault()
        const formData = await new FormData(e.target)
        axios.post('http://localhost:3000/postImage' , formData)
        .then((res) => {
            console.log(res)
            alert(`${res.data.message}`)
            navigate("/feed")
        })
        .catch((err) => {
            console.log(err)
        })
    }
    return (
        <>
        <div className='feed' >Upload Your Post<span className="home"><Link to="/">Home</Link></span>  <span><Link to="/feed">Show Feed</Link></span></div>
            <div className="create-post-card">
                <h2>Create a Post</h2>

                <form onSubmit={(e) => handleData(e)}>
                    <div className="input-group">
                        <label htmlFor="caption">Caption</label>
                        <textarea id="caption" name="caption" placeholder="What's on your mind?"></textarea>
                    </div>


                    <div className="input-group">
                        <label htmlFor="image">Upload Image</label>
                        <div className="file-drop-area">
                            <input type="file" id="image" name="image" accept="image/*" />
                            <p>Click or drag image here</p>
                        </div>
                    </div>

                    <button type="submit" className="submit-btn">Post to Feed</button>
                </form>
            </div>
        </>
    )
}

export default CreatePost