import  { useState, useEffect } from 'react'
import axios from 'axios';

import { Link } from 'react-router-dom';


function Feed() {
    const [img, setImg] = useState([]);
    
    const deletePost = (id) => {
        const confirm = window.confirm("Are you sure to delete the post?")
        if(confirm){
            axios.delete(`http://localhost:3000/deletePost/${id}`)
        .then((res)=>{
            console.log(res)
            setImg(images => images.filter((post) => post._id !== id))
            
            alert(`${res.data.message}`)
        })
        .catch((err) => {
            console.log(err)
        })
        }else{
            alert("Post not deleted!")
        }
    }
    useEffect(() => {
        axios.get('http://localhost:3000/posts')
            .then((res) => {
                // IMPORTANT: Use res.data.posts because the array is inside the 'posts' key
                console.log(res.data.posts)
                setImg(res.data.posts); 
            })
            .catch(err => console.log(err));
    }, []);

    return (
        <div className='post-feed'>
            <div className='feed' >My Feed <span className='home'><Link to="/">Home</Link></span>  <span><Link to="/create-post">Upload</Link></span></div>
            {img.length > 0 ? 
            img.map((singlePost) => {
                return (
                    <div key={singlePost._id} className='post-card'>
                        <img 
                            src={singlePost.image}  // Changed from .img to .image
                            alt="Post content" 
                            style={{ width: '100%', borderRadius: '8px' }} 
                        />
                        {/* Note: Your data didn't show a caption, add one if it exists */}
                        <div style={{display: "flex" , justifyContent : "space-between" , margin : "10px 0px"}}>
                         <h3 style={{ marginTop: '10px' }}>{singlePost.caption || "No Caption"}</h3>
                        <button onClick={() => deletePost(singlePost._id)} className='del' style={{backgroundColor : "red" , color : "white" , padding : "10px 20px" , border : "none" , borderRadius : "10px" ,}}>Delete</button>
                        </div>
                    </div>
                );
            })
            : <h1 className='not'>Nothing to Show..</h1>}
        </div> 
    );
}

export default Feed;