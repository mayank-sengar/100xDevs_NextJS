import { NextResponse } from "next/server";


export function GET(){
    return NextResponse.json({
        user: "me",
        password:"1234"
    })
}

export function POST(){
    return NextResponse.json({
        user: "me2",
        password:"12345"
    })
}


