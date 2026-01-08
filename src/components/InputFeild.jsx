import React from 'react'

export default function InputFeild({type,name,value,onChange,placeholder}) {
  return (
     <>
          
     <input
            type= {type}
            name= {name}
            value={value}
            onChange={onChange}
            className="w-full rounded border px-3 py-2 focus:outline-none focus:ring"
            placeholder= {placeholder}
          />
      </>
  )
}
