# QUICK SETUP GUIDE
# ================

## STEP 1: Get your Azure Speech Key

1. Go to: https://portal.azure.com
2. Search for "Speech" → Click "Create"
3. Fill in the form:
   - Subscription: your subscription
   - Resource Group: create new or select existing
   - Region: Central India (or closest to you)
   - Name: anything (e.g., "speech-resource")
   - Pricing: Free or Standard
4. Click "Create" and wait for deployment
5. Go to the resource → "Keys and Endpoint" (left sidebar)
6. Copy KEY 1 (it's a long string)
7. Copy LOCATION/REGION (e.g., "centralindia")

## STEP 2: Update your .env file

Open the file: `.env`

Find these lines:
```
AZURE_SPEECH_KEY=your_azure_speech_key_here
AZURE_SPEECH_REGION=centralindia
```

Replace with your actual key and region:
```
AZURE_SPEECH_KEY=<paste-your-key-here>
AZURE_SPEECH_REGION=<your-region>
```

Example:
```
AZURE_SPEECH_KEY=abcd1234efgh5678ijkl9012mnop3456
AZURE_SPEECH_REGION=centralindia
```

## STEP 3: Restart the server

1. Stop the app (Ctrl+C)
2. Run: npm start
3. Go to: http://localhost:3000

That's it! The website is now ready to use.
