
import { createContext, useState } from "react";
import main from "../Config/gemini";
import { marked } from "marked";

export const Context = createContext();

const ContextProvider = (props) => {
    const [input, setInput] = useState("") //user jo bhi prompt type karta hai wo input state mein save hota hai or setinput se input box ki value update hoti hai 
    const [recentPrompt, setRecentPrompt] = useState(""); // jo last prompt user ne bheja hai wo is state mein save hota hai cause of this hum sidebar mein latest prompt dikha skte hai 
    const [previousPrompt, setPreviousPrompt] = useState([]); // saare pehle ke prompt is array mein store hote hai isse sidebar mein recent prompt ki history dikh skti hai 
    const [showResult, setShowResult] = useState(false) // jab user prompt bhejta hai to result show karna hai ya nahi ye control karta hai true hone par dikhta hai 
    const [loading, setLoading] = useState(false); //jab gemini api se answer aa rha hota hai to loading true ho jaati hai loader dikhne k liye use hota hai or input box hide hojata hai 
    const [resultData, setResultData] = useState('')//api se jo answer milta hai wo is resultData state mein store hota hai 

    const delayPara = (indexNo, nextWord) => {
        setTimeout(() => { setResultData(prev => prev + nextWord) }, 75 * indexNo)
    }

    // Format response using markdown
    const formatResponse = (response) => {
        let html = marked.parse(response || "");
        // Optionally, highlight keywords or add custom styles here
        return html;
    }
    const newChat = () => {
        setLoading(false);
        setShowResult(false)
    }
    const onSent = async (prompt) => {
        setResultData("")
        setLoading(true)
        setShowResult(true)
        let response;
        if (prompt !== undefined) {
            if(!previousPrompt.includes(prompt)){
                setPreviousPrompt(prev=>[...prev,prompt])
            }
            setRecentPrompt(prompt)
            response = await main(prompt)
        } else {
            if(!previousPrompt.includes(input)){
                setPreviousPrompt(prev => [...prev, input])
            }
            setRecentPrompt(input)
            response = await main(input)
        }

        // Format response using markdown
        const formatted = formatResponse(response);
        // Typewriter effect for formatted HTML (word by word)
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = formatted;
        const textContent = tempDiv.textContent || tempDiv.innerText || "";
        let newResponseArray = textContent.split(" ");
        for (let i = 0; i < newResponseArray.length; i++) {
            const nextWord = newResponseArray[i];
            delayPara(i, nextWord + " ");
        }
        // After typewriter, set full formatted HTML
        setTimeout(() => {
            setResultData(formatted);
            setLoading(false);
            setInput("");
        }, 75 * newResponseArray.length + 200);
    }
    const contextValue = {
        previousPrompt,
        setPreviousPrompt,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        newChat
    }
    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider