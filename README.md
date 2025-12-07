NeuroLens

A cognitive state coach built with Gemini 3 Pro. NeuroLens takes a selfie and a short sentence from the user and produces a real time report of focus stress fatigue cognitive load and emotional stability. It also generates a one hour action plan and a three hour adaptive study plan based on the user’s current state.

Overview

Most people guess how focused or stressed they are. NeuroLens gives a clear and simple picture using multimodal reasoning. It reads facial cues posture and expression from the uploaded selfie and combines that with the short text the user provides. Gemini 3 Pro produces a structured JSON object followed by a human readable summary. The app parses this output and displays it as a clean dashboard.

Features

Multimodal reasoning with Gemini 3 Pro

Five scored cognitive metrics

Natural language summary of mental state

Three clear actions for the next hour

A full three hour plan that balances deep work and recovery

Built entirely in Google AI Studio

Simple upload interface

Markdown enabled summaries

Demo Links

AI Studio App:
https://your-public-app-link

Video Demo (2 minutes):
https://your-youtube-link

Pipeline

User uploads selfie or video

User enters a short description

App sends both inputs to Gemini 3 Pro

Gemini returns JSON with five scores state label insights actions study plan

Frontend parses and renders the dashboard

Tech Stack

Google AI Studio (Build)

Gemini 3 Pro Preview

Typescript

React

Vite

Tailwind

react markdown

How to Run Locally

Prerequisite: Node.js

npm install


Set your GEMINI_API_KEY in .env.local

npm run dev

Note

NeuroLens is not a medical device or diagnostic tool. It is designed for students and knowledge workers who want a clearer sense of their cognitive readiness.
