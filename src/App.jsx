import NavBar from "./components/NavBar"
import Section from "./Section.jsx"

export default function App() {

  let rightC = [
    {
      img:"https://img.freepik.com/premium-photo/corporate-portrait-proud-with-business-man-office-start-professional-career-as-intern-company-confident-suit-with-smile-formal-employee-workplace-administration_590464-381909.jpg?semt=ais_incoming&w=740&q=80",
      intro: "",
      tag: "Follow"
    },
    {
      img:"https://images.pexels.com/photos/2955376/pexels-photo-2955376.jpeg?cs=srgb&dl=pexels-teddyjmodel-2955376.jpg&fm=jpg",
      intro: "",
      tag: "Like"
    },
    {
      img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmVzc2lvbmFsJTIwcGVvcGxlfGVufDB8fDB8fHww",
      intro: "",
      tag: "Subscribe"
    },
    {
      img:"https://images.stockcake.com/public/2/8/1/28151652-770c-4c95-9d73-0255fe99a918_large/professional-woman-presenting-stockcake.jpg",
      intro: "",
      tag: "Setiesfied"
    },
    
  ]

  return (
    <>
      <NavBar />

      <Section rightC={rightC} />
    </>
  )
}