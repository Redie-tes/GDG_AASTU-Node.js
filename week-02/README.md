## Week 02 – TaskFlow CLI Task Manager

### Overview

The TaskFlow CLI is a command-line task management tool built using Node.js. It allows users to create, view, complete, and delete tasks. Tasks are stored locally in a JSON file.

### Requirements

- Node.js
- npm

### Running the CLI

Use the following commands from the project root directory.

**Add a task**
```bash
npm run cli -- add "Write report"
```

**List all tasks**
```bash
npm run cli -- list
```

**Filter tasks by status**
```bash
npm run cli -- list todo
npm run cli -- list in-progress
npm run cli -- list done
```

**Mark a task as completed**

```bash
npm run cli -- done "TASK_ID"
```

**Delete a task**

```bash
npm run cli -- delete "TASK_ID"
```

### Task Structure

Each task contains:

- `id`: Unique identifier.
- `title`: Task description.
- `status`: `todo`, `in-progress`, or `done`.
- `priority`: `low`, `medium`, or `high`.
- `createdAt`: Task creation timestamp.

### Data Storage

Tasks are stored in `data/tasks.json`. The file is generated locally and excluded from Git using `.gitignore`.

### Error Handling

The CLI validates task titles and task IDs. Invalid input produces a human-readable error message and exits with status code 1.

### Asynchronous File Operations

The project uses Node.js `fs/promises` to read and write task data asynchronously. This prevents file operations from blocking the main event loop. Data is written to a temporary file before being renamed to the target file to reduce the risk of partially written JSON files.