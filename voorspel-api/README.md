# Voorspel-API

## Installatie
npm install
cp .env.example .env
npm run seed
npm run dev

## Seed-gebruikers

| Username | Wachtwoord | Rol    |
|----------|------------|--------|
| admin    | admin123   | admin  |
| alice    | alice123   | player |
| bob      | bob123     | player |

Wachtwoorden worden met bcrypt gehasht opgeslagen.

## Starten met Docker
Vanuit de hoofdmap van de repo:
- docker compose up --build
- docker compose exec api npm run seed

API: http://localhost:3000

## Scoring
- Juiste winnaar of gelijkspel: +1
- Exacte uitslag: +2 (cumulatief, dus exact = 3 punten)