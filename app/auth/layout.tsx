export default function layout({children}){
return (
    <div>
        <div className= "h-2 bg-gray-800 pb-8">Quizly</div>
        {children}
    </div>
)
}