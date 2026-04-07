const express = require('express')
const app = express()

app.use(express.json())

let confessionList = []
let confessionIdCounter = 0

function handleAll(req, res, actionType) {
  const requestBody = req.body
  const requestParams = req.params

  if (actionType === 'create') {
    if (!requestBody) {
      res.status(400).json({ msg: 'bad' })
    } else {
      if (requestBody.text) {
        if (requestBody.text.length < 500) {
          if (requestBody.text.length > 0) {

            const validCategories = ["bug", "deadline", "imposter", "vibe-code"]

            if (validCategories.includes(requestBody.category)) {

              const newConfession = {
                id: ++confessionIdCounter,
                text: requestBody.text,
                category: requestBody.category,
                created_at: new Date()
              }

              confessionList.push(newConfession)
              console.log("added one info " + newConfession.id)

              res.status(201).json(newConfession)

            } else {
              res.status(400).send("category not in stuff")
            }

          } else {
            res.status(400).send("too short")
          }
        } else {
          res.status(400).json({ error: "text too big, must be less than 500 characters long buddy" })
        }
      } else {
        res.status(400).json({ msg: 'need text' })
      }
    }

  } else if (actionType === 'getAll') {

    let sortedConfessions = confessionList.sort((a, b) => b.created_at - a.created_at)

    const responseData = {
      data: sortedConfessions,
      count: sortedConfessions.length
    }

    console.log("fetching all data result")
    res.json(responseData)

  } else if (actionType === 'getOne') {

    const confessionId = parseInt(requestParams.id)

    const foundConfession = confessionList.find(item => item.id === confessionId)

    if (foundConfession) {
      if (foundConfession.text) {
        console.log("found info with " + foundConfession.text.length + " chars")
        res.json(foundConfession)
      } else {
        res.status(500).send("broken")
      }
    } else {
      res.status(404).json({ msg: 'not found' })
    }

  } else if (actionType === 'getCat') {

    const categoryParam = requestParams.cat
    const validCategories = ["bug", "deadline", "imposter", "vibe-code"]

    if (validCategories.includes(categoryParam)) {

      let filteredConfessions = confessionList.filter(function(confessionItem) {
        return confessionItem.category === categoryParam
      }).reverse()

      res.json(filteredConfessions)

    } else {
      res.status(400).json({ msg: 'invalid category' })
    }

  } else if (actionType === 'del') {

    if (req.headers['x-delete-token'] !== 'supersecret123') {
      res.status(403).json({ msg: 'no permission' })
    } else {

      if (requestParams.id) {

        const confessionId = parseInt(requestParams.id)

        const confessionIndex = confessionList.findIndex(item => item.id === confessionId)

        if (confessionIndex !== -1) {

          const deletedItems = confessionList.splice(confessionIndex, 1)

          console.log("deleted something")
          res.json({ msg: "ok", item: deletedItems[0] })

        } else {
          res.status(404).json({ msg: "not found buddy" })
        }

      } else {
        res.status(400).send("no id")
      }
    }

  } else {
    res.status(500).send("error")
  }
}

// Routes
app.post('/api/v1/confessions', (req, res) => handleAll(req, res, 'create'))

app.get('/api/v1/confessions', (req, res) => handleAll(req, res, 'getAll'))

app.get('/api/v1/confessions/:id', (req, res) => handleAll(req, res, 'getOne'))

app.get('/api/v1/confessions/category/:cat', (req, res) => {
  if (req.params.cat) {
    handleAll(req, res, 'getCat')
  }
})

app.delete('/api/v1/confessions/:id', (req, res) => handleAll(req, res, 'del'))

app.listen(3000, () => {
  console.log('running on 3000')
})

if (confessionList.length > 500) {
  console.log("too many")
}