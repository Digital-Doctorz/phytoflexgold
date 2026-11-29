import { NextRequest, NextResponse } from "next/server"
import { getAdminDb, getAdminAuth } from "@/lib/firebase-admin"
import { FirebaseError } from "firebase-admin/app"

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // With native Firebase Email/Password auth, the client handles sign-in directly
    // This endpoint is now used to create a custom token for server-side verification
    // or to ensure the user document exists in Firestore
    
    const auth = getAdminAuth()
    const db = getAdminDb()

    // Get user by email from Firebase Auth
    let userRecord
    try {
      userRecord = await auth.getUserByEmail(email)
    } catch (error) {
      const firebaseError = error as FirebaseError
      if (firebaseError.code === "auth/user-not-found") {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
      }
      throw error
    }

    // Verify user exists in Firestore, create if not
    const userDoc = await db.collection("users").doc(userRecord.uid).get()
    
    if (!userDoc.exists) {
      // Create user document in Firestore
      await db.collection("users").doc(userRecord.uid).set({
        email: userRecord.email,
        role: "USER",
        createdAt: new Date(),
        updatedAt: new Date(),
      })
    }

    // Create custom token for server-side API access
    const customToken = await auth.createCustomToken(userRecord.uid, {
      email: userRecord.email,
      role: userDoc.exists ? userDoc.data()?.role || "USER" : "USER",
    })

    return NextResponse.json({ 
      customToken, 
      uid: userRecord.uid, 
      email: userRecord.email, 
      role: userDoc.exists ? userDoc.data()?.role || "USER" : "USER" 
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
