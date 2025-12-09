// CRUD

import { Note } from "../models/note.model.js"

export const handleCreateNote = async (req, res) => {
    try {
        const data = req.body
        const user = req.user

        const newNote = await Note.create({
            content: data.content,
            title: data.title,
            user: user._id
        })

        return res.json({
            message: "Note Created",
            data: newNote
        })

    } catch (error) {
        return res.status(500).json({
            message: "Server Error"
        })
    }
}

export const handleEditNote = async (req, res) => {
    try {
        const data = req.body
        const user = req.user



        const note = await Note.findOneAndUpdate({
            _id: data.id,
            user: user.id
        }, data)

        if (!note) {
            return res.status(400).json({
                message: "Note not found"
            })
        }

        const updatedNote = await Note.findById(note.id)

        return res.json({ data: updatedNote, message: "Note updated" })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error"
        })
    }
}


export const handleGetMyNotes = async (req, res) => {
    try {
        const user = req.user

        const notes = await Note.find({
            user: user.id
        }).sort({
            createdAt: -1
        })

        return res.json({
            message: "All Notes",
            data: notes
        })

    } catch (error) {
        return res.status(500).json({
            message: "Server Error"
        })
    }
}


export const handleDeleteNote = async (req, res) => {
    try {
        const user = req.user
        const { id } = req.params

        const notes = await Note.findOneAndDelete({
            user: user.id,
            _id: id
        })

        if (!notes) {
            return res.status(400).json({
                message: "Note not found"
            })
        }

        return res.json({
            message: "Note delted",
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Server Error"
        })
    }
}

export const handleGetMyNotesById = async (req, res) => {
    try {
        const user = req.user
        const { id } = req.params

        const note = await Note.findOne({
            user: user.id,
            _id: id
        })

        if (!note) {
            return res.status(404).json({
                message: "Note not found",
            })
        }

        return res.json({
            message: "Note fetch success",
            data: note
        })

    } catch (error) {
        return res.status(500).json({
            message: "Server Error"
        })
    }
}