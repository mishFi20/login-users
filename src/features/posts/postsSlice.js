import { createSlice } from "@reduxjs/toolkit";
import Posts from "../../pages/Posts";

const initialState = {
    Posts: []
}

export const postsSlice = createSlice({
    name: 'posts',
    initialState, 
    reducers: {
        setPosts: (state, action) => {
            state.posts = action.payload
        }
    }
})

export const { setPosts } = postsSlice.actions
export default postsSlice.reducer