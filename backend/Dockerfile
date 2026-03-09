# -------------------------
# BASE IMAGE
# -------------------------
FROM python:3.10-slim

# -------------------------
# SYSTEM DEPENDENCIES
# -------------------------
RUN apt-get update && apt-get install -y \
    chromium \
    chromium-driver \
    curl \
    wget \
    unzip \
    && rm -rf /var/lib/apt/lists/*

# -------------------------
# WORKING DIRECTORY
# -------------------------
WORKDIR /app

# -------------------------
# COPY REQUIREMENTS
# -------------------------
COPY requirements.txt .

# -------------------------
# INSTALL PYTHON PACKAGES
# -------------------------
RUN pip install --no-cache-dir -r requirements.txt

# -------------------------
# COPY PROJECT FILES
# -------------------------
COPY . .

# -------------------------
# EXPOSE PORT
# -------------------------
EXPOSE 8000

# -------------------------
# START SERVER
# -------------------------
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]