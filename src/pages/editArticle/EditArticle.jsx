import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import MyNavbar from "../../components/navbar/MyNavbar";
import { Form, Button } from "react-bootstrap";
import Swal from 'sweetalert2';

function EditArticle () {

    const articleId = useParams().articleId; 
    const [articleData , setArticleData] = useState({})

    useEffect(() => {
    axios.get(`http://localhost:9000/articles/${articleId}`)
    .then(response => setArticleData(response.data))
    } , [])

    const editArticleHandler = () => {
      axios.put(`http://localhost:9000/articles/${articleId}`, articleData)
       Swal.fire({
        title: 'article has succesfully edited',
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton : false
       })
    }

   const formHandler = (e) =>{
  setArticleData({...articleData, [e.target.name]: e.target.value})
}

    return(
               <>
        <MyNavbar/>
        <div className='formContainer'>
    <Form>
      <Form.Group className="mb-3" >
        <Form.Label>Title</Form.Label>
        <Form.Control
        value={articleData.title}
        name='title' 
        onChange={formHandler} 
        type="text" 
        placeholder="enter the article title" />
      </Form.Group>

       <Form.Group className="mb-3" >
        <Form.Label>Description</Form.Label>
        <Form.Control 
        value={articleData.description}
        name='description'
        onChange={formHandler} 
        type="text" 
        placeholder="enter the description" />
      </Form.Group>

       <Form.Group className="mb-3" >
        <Form.Label>Writer</Form.Label>
        <Form.Control
        value={articleData.writer}
        name='writer' 
        onChange={formHandler} 
        type="text" 
        placeholder="enter the writer" />
      </Form.Group>

       <Form.Group className="mb-3" >
        <Form.Label>Category</Form.Label>
        <Form.Control 
        value={articleData.category}
        name='Category'
        onChange={formHandler} 
        type="text" 
        placeholder="enter the subject" />
      </Form.Group>

       <Form.Group className="mb-3" >
        <Form.Label>Image</Form.Label>
        <Form.Control 
        value={articleData.image}
        name='image'
        onChange={formHandler} 
        type="text" 
        placeholder="place the image" />
      </Form.Group>

         <Form.Group className="mb-3" >
        <Form.Label>Reading Time</Form.Label>
        <Form.Control 
        value={articleData.readingTime}
        name='readingTime'
        onChange={formHandler} 
        type="number" 
        placeholder="enter the reading time" />
      </Form.Group>

      <Button onClick={editArticleHandler} variant="primary" type="button">
        edit article
      </Button>
    </Form>
        </div>
        </>
    );
}

export default EditArticle