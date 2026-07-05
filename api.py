from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sys
import os
import json

# Ensure current directory is on path so existing modules can be imported
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

app = FastAPI(title="LinkedIn Sourcing Agent API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict to your Vercel domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SourceRequest(BaseModel):
    job_description: str
    max_candidates: int = 10


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "LinkedIn Sourcing Agent"}


@app.post("/api/source")
def source_candidates(request: SourceRequest):
    if not request.job_description.strip():
        raise HTTPException(status_code=400, detail="Job description cannot be empty")

    try:
        from linkedin_agent import LinkedInSourcingAgent

        agent = LinkedInSourcingAgent()
        result = agent.process_job(
            job_description=request.job_description,
            max_candidates=request.max_candidates,
        )

        # Fetch full candidate data from DB (process_job only returns 5 fields)
        job_id = int(result["job_id"])
        full_candidates = agent.database.get_candidates_for_job(job_id)

        enriched = []
        for c in full_candidates[:5]:
            # Normalize skills — may be list or raw JSON string
            skills = c.get("skills", [])
            if isinstance(skills, str):
                try:
                    skills = json.loads(skills)
                except Exception:
                    skills = []
            if not isinstance(skills, list):
                skills = []

            # Normalize score_breakdown
            score_breakdown = c.get("score_breakdown", {})
            if isinstance(score_breakdown, str):
                try:
                    score_breakdown = json.loads(score_breakdown)
                except Exception:
                    score_breakdown = {}

            enriched.append(
                {
                    "name": c.get("name", ""),
                    "linkedin_url": c.get("linkedin_url", ""),
                    "headline": c.get("headline", ""),
                    "current_company": c.get("current_company", ""),
                    "location": c.get("location", ""),
                    "skills": skills,
                    "fit_score": float(c.get("fit_score") or 0),
                    "score_breakdown": score_breakdown,
                    "outreach_message": c.get("outreach_message", ""),
                }
            )

        return {
            "job_id": result["job_id"],
            "candidates_found": result["candidates_found"],
            "top_candidates": enriched,
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
