import { NextRequest, NextResponse } from "next/server"
import { getAdminDb, getAdminAuth } from "@/lib/firebase-admin"
import { FirebaseError } from "firebase-admin/app"

export async function POST(req: NextRequest) {
  try {
    const { email, password, role = "USER" } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    const auth = getAdminAuth()
    const db = getAdminDb()

    // Check if user already exists
    try {
      await auth.getUserByEmail(email)
      return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 })
    } catch (error) {
      const firebaseError = error as FirebaseError
      if (firebaseError.code !== "auth/user-not-found") {
        throw error
      }
    }

    // Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email,
      password,
      emailVerified: false,
    })

    // Create user document in Firestore
    await db.collection("users").doc(userRecord.uid).set({
      email: userRecord.email,
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    // Create custom token for immediate login
    const customToken = await auth.createCustomToken(userRecord.uid, {
      email: userRecord.email,
      role,
    })

    return NextResponse.json({ 
      customToken, 
      uid: userRecord.uid, 
      email: userRecord.email, 
      role 
    }, { status: 201 })
  } catch (error) {
    console.error("Registration error:", error)
    
    // Handle Firebase Auth errors
    const firebaseError = error as FirebaseError
    if (firebaseError.code === "auth/email-already-exists") {
      return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 })
    }
    if (firebaseError.code === "auth/invalid-email") {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }
    if (firebaseError.code === "auth/weak-password") {
      return NextResponse.json({ error: "Password is too weak" }, { status: 400 })
    }
    
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
