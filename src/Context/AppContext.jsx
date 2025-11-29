import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"

// Import from Vite Env
const baseUrl = import.meta.env.VITE_baseUrl;

// Step 1 - Creation of Context
export const AppContext = createContext();

export const AppContextProvider = ({children})=> {

    const [loading,setLoading] = useState(false)
    const [posts,setPosts] = useState([])
    const [page,setPage] = useState(1);
    const [totalPages,setTotalPages] = useState(null)
    const navigate = useNavigate();

    const fetchBlogPosts = async(page = 1, tag = null, category)=> {

        let url = `${baseUrl}?page=${page}`

        if(tag)
        {
            url += `&tag=${tag}`
        }

        if(category)
        {
            url += `&category=${category}`
        }

        try{
            setLoading(true)
            const output = await axios.get(url)
            const result = output.data

            if(!result.posts || result.posts.length === 0)
            {
                toast.error(" Something went wrong!");
            }

            console.log(result)
            setPosts(result.posts)
            setPage(result.page)
            setTotalPages(result.totalPages)
        }
        catch(err){
            toast.error("Error In Fetching Data ->",err)
            // toast.error("Something went wrong!")
            setPosts([])
            setPage(1)
            setTotalPages(null)
        }
        finally{
            setLoading(false)
        }
    }

    const handlePageChange = (page)=> {
        navigate({ search : `?page=${page}` })
        setPage(page);
        // fetchBlogPosts(page);
    }

    // Context
    const value = {
        loading,
        setLoading,
        posts,
        setPosts,
        page,
        setPage,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        handlePageChange,
    }

    // Step 2 - Providing Context
    return (
        <AppContext.Provider value={value} >
            {children}
        </AppContext.Provider>
    )

}