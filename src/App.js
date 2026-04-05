import Footer from "./Footer";
import Header from "./Header";
import Content from "./Content";
import { useState, useEffect } from "react";
import "./App.css";
import AddItem from "./AddItem";
import SearchItem from "./SearchItem";
import apiRequest from "./apiRequest";
function App() {
  const API_URL="http://localhost:3500/items"
  const [items, setItems]=useState([])
    const [newItem, setNewItem]=useState('')
    const [search, setSearch]=useState('')
    const [fetchError, setFetchError]=useState(null)
    const [isLoading, setIsLoading]=useState(true)
    useEffect(() =>{
      const fetchItems=async()=>{
        try{
          const response=await fetch(API_URL)
          if(!response.ok){
            throw new Error("Failed to fetch items")
          }
          const listItems=await response.json()
          setItems(listItems)
          setFetchError(null)
        }catch(err){
          console.error("Error fetching items:", err)
          setFetchError(err.message)
        }
        finally{
          setIsLoading(false)
        }
      }
      setTimeout(() => {
        (async () => await fetchItems())()
      }, 2000);
    }, [])
    //for CRUD operation ==> Create, Read, Update, Delete || Create AND Read are done in useEffect
    const addItem=async (item)=>{
      const id=items.length ? items[items.length-1].id + 1 : 1
      const addNewItem={id, checked:false, item}
      const listItems=[...items, addNewItem]
      setItems(listItems)
      //CRUD operation for create or add new item to the list
      const postOptions={
        method:"POST",//Post method is used to add new item to the list
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(addNewItem)
      }
      const result=await apiRequest(API_URL, postOptions)
      if(result) setFetchError(result)
    }

    const handleCheck=async(id)=>{
        const listItems=items.map((item)=>item.id === id ? {...item,checked:!item.checked} : item)
        setItems(listItems)
        //CRUD operation for update 
        const myItem=listItems.filter((item)=>item.id === id)
        const updateOptions={
          method:"PATCH",//Patch method is used to update the checked property of the item
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify({checked:myItem[0].checked})
        }
        const result=await apiRequest(`${API_URL}/${id}`,updateOptions)
        if(result) setFetchError(result)
    }

    const handleDelete=async(id)=>{
        const listItems=items.filter((item)=>item.id !== id)
        setItems(listItems)
        //CRUD operation for delete
        const deleteOptions={
          method:"DELETE"
        }
        const result=await apiRequest(`${API_URL}/${id}`,deleteOptions)
        if(result) setFetchError(result)
    }
    
    const handleSubmit=(e)=>{
      e.preventDefault()
      if(!newItem) return
      //add new item to the list
      addItem(newItem)
      setNewItem('')
    }

    return (
    <div className="App">
      <Header title="To Do List App Using React" />
      <AddItem  
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />
      <SearchItem 
        search={search}
        setSearch={setSearch}
      />
      <main className="App-main">
        {isLoading && <p style={{ color: "blue" }}>Loading items...</p>}
        {fetchError && <p style={{ color: "red" }}>{`Error: ${fetchError}`}</p>}
        {!isLoading && !fetchError && (
          <Content 
            items={items.filter(item=>((item.item).toLowerCase()).includes(search.toLowerCase()))} 
            handleCheck={handleCheck} 
            handleDelete={handleDelete} 
          />
        )}
      </main>
      <Footer 
        length={items.length}
      />
    </div>
  );
}
export default App;
