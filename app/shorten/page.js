"use client"
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'

const page = () => {
    const [url, seturl] = useState("")
    const [shorturl, setsurl] = useState("")
    const [generate, setgen] = useState("")

    const getGenerate = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                setgen(`${process.env.NEXT_PUBLIC_URI}/${shorturl}`)
                seturl("")   
                setsurl("")
                console.log(result)
                alert(result.message)
            
            })
            .catch((error) => console.error(error));
    }

    const handlechange = (e) => {
       if(e.target.name === "url"){
        seturl(e.target.value)
       }
       if(e.target.name === "shorturl"){
        setsurl(e.target.value)
       }
    }

    return (<>
        <div>
            <h1 className='text-3xl font-bold text-center my-3'>Generate your short URLs</h1>
            <div className='w-1/2 mx-auto flex flex-col my-2 gap-4'>
                <input name='url' value={url} type="text" placeholder='Enter URL' onChange={handlechange} className='bg-white rounded-lg py-1 px-1' />
                <input name='shorturl' value={shorturl} type="text" placeholder='Enter your lliked shorten URL' onChange={handlechange} className='bg-white rounded-lg py-1 px-1' />
                <button className='bg-blue-300 hover:bg-[#15b1f4] cursor-pointer px-2.5 py-1 rounded-lg' onClick={getGenerate}>Generate</button>
            </div>
            {generate && <> <span className='font-bold text-lg'>Your Link </span><code><Link target="_blank" href={generate}>{generate}</Link>
            </code></>}
        </div>
    </>
    )
}

export default page
