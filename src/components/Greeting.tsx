interface GreetingProps {name: string; age:number}

const Greeting = ({name, age} :GreetingProps) =>  {
  return (
    <div>
        <h1>გამარჯობა, {name}! შენ ხარ {age} წლის {age >= 18 && "სრულწლოვანი"}.</h1>
        
    </div>
  )
}

export default Greeting