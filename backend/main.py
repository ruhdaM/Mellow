from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import CheckInCreate
import os
from database import get_connection
from psycopg.rows import dict_row
import psycopg

app = FastAPI(
    title="Mellow API",
    description="Backend API for Mellow, an AI-powered personal wellness intelligence platform.",
    version="1.0.0"
)

origins = ["http://localhost:5173",
           "http://127.0.0.1:5173"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)

@app.get("/")
def root():
    return {
        "message": "Welcome to Mellow",
        "version": app.version
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }

@app.post("/checkins", status_code=201)
def create_checkin(checkin: CheckInCreate):

    user_id = os.getenv("TEST_USER_ID")

    try:
        with get_connection() as connection:
            with connection.cursor(row_factory=dict_row) as cursor:
                cursor.execute(
                    """
                    INSERT INTO checkins (user_id, mood, sleep, energy, stress, notes)
                    VALUES (%s, %s, %s, %s, %s, %s)
                    RETURNING *;
                    """,
                    (user_id, checkin.mood, checkin.sleep, checkin.energy, checkin.stress, checkin.notes)
                )
                result = cursor.fetchone()

        return {
            "message": "Check-in submitted successfully",
            "data": result
        }
    except psycopg.OperationalError as error:
        raise HTTPException(
            status_code=503,
            detail="Database temporarily unavailable."
        ) from error
    except psycopg.Error as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to save check-in."
        ) from error

@app.get("/checkins")
def get_checkins():
    test_user_id = os.getenv("TEST_USER_ID")

    try:
        with get_connection() as connection:
            with connection.cursor(row_factory=dict_row) as cursor:
                cursor.execute(
                    """
                    SELECT *
                    FROM checkins
                    WHERE user_id = %s
                    ORDER BY created_at DESC, id DESC
                    """,
                    (test_user_id,)
                )
                result = cursor.fetchall()

        return {
            "data": result
        }
    except psycopg.OperationalError as error:
        raise HTTPException(
            status_code=503,
            detail="Database temporarily unavailable."
        ) from error
    except psycopg.Error as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve check-ins."
        ) from error

@app.get("/checkins/latest")
def get_latest_checkin():
    try:
        test_user_id = os.getenv("TEST_USER_ID")

        with get_connection() as connection:
            with connection.cursor(row_factory=dict_row) as cursor:
                cursor.execute(
                    """
                    SELECT *
                    FROM checkins
                    WHERE user_id = %s
                    ORDER BY created_at DESC, id DESC
                    LIMIT 1
                    """,
                    (test_user_id,)
                )
                result = cursor.fetchone()

        return {
            "data": result
        }
    except psycopg.OperationalError as error:
        raise HTTPException(
            status_code=503,
            detail="Database temporarily unavailable."
        ) from error
    except psycopg.Error as error:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve the latest check-in."
        ) from error
