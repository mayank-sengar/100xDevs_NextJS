import axios from "axios"

interface TodoItem {
  id: number;
  todo: string;
  completed: boolean
}


 async function fetchList(url: string){
    const response = await axios.get(url)
    return response.data.todos;
}

export default async function list(){
    //this will run in server itself
    // "https://dummyjson.com/todos"
    // "http://localhost:3000/api/v1/user/details"
      const list = await fetchList("https://dummyjson.com/todos");
    return (
        <div className = "p-[50px]">
            <h1 className="text-3xl "> To dos </h1>
            {list.map((item: TodoItem)=>(
                <div key={item.id}>{item.todo} and is {item.completed ? "completed" : "not completed"} </div>
            ))}
        </div>
    )
}