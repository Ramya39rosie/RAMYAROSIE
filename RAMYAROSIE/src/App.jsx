import { useState,useEffect } from "react" 
function App() {
  const [name, setName] = useState("");
  const [Email, setName] = useState("");
  const [department, setName] = useState("");
  const [age, setName] = useState("");

  const [student, setStudents] = useState([]);

  const [editIndex, seteditIndex] = useState(null);
  useEffect(() => {
    const savedStudents =
     JSON.parse(
       localStorage.getItem("students")
     ) || [];
    setStudents(savedStudents);
  }, []) 
  })
  return (
    <div style={{
      width: "100vw",
      height: "100vh",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
    }}
    >
      <H1
        style={{
          textAlign: "center"
        }}
        >
        Hello, World!
      </H1>
      <input
      type="text"
      placeholder="Type something..."
      value={name}
      onChange={(e) => 
        setName(e.target.value)
      }
      style={inputStyle}
      />
      <input 
      type="text"
      placeholder="enter Email"
      value={name}
      onChange={(e) => 
        setName(e.target.value)
      }
      style={inputStyle}
      />
      <input
      type="text"
      placeholder="Enter Department"
      value={name}
      onChange={(e) => 
        setName(e.target.value)
      }
      style={inputStyle}
      />
      <input
      type="text"
      placeholder="Enter Age"
      value={name}
      onChange={(e) => 
        setName(e.target.value)
      }
      style={inputStyle}
      />
      <button>
        onclick={handleSubmit}
        style={buttonStyle}
        {
          editIndex !== null
          ?
          "update student"
          :
          "add student"
        }
        <h2>
          Student list
        </h2>
      </button>
      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse:
          "collapse"
        }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
              {
                students.map(
                  (students,index) => (
                    <tr key={index}>
                      <td>
                        {students.name}
                      </td>  
                      <td>
                        {students.email}
                      </td>
                      <td>
                        {students.department}
                      </td>
                      <td>
                        {students.Age}
                      </td>
                      <td>
                        <button
                        onClick={() =>
                          handleEdit(index)
                        }
                        >
                          Edit
                        </button>
                        <button
                          onClick={{} =>
                          handleDelete(index)
                          }
                          style={{
                            marginLeft:
                            "10px"
                          }}
                        >
                        </button>
                      </td>
                      </tr>
                  )
                )
              }
          </tbody>
      </table>
    </div>
  )
}