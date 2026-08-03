import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SettingsForm from './SettingsForm'

describe('SettingsForm', () => {
  it('blocks submission when name is empty', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Name is required')).toBeInTheDocument()
  })

  it('blocks submission when email is invalid', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/^name$/i), 'Alice')
    await user.type(screen.getByLabelText(/^email$/i), 'notanemail')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Email must contain @')).toBeInTheDocument()
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument()
  })

  it('blocks submission when passwords do not match', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/^name$/i), 'Alice')
    await user.type(screen.getByLabelText(/^email$/i), 'alice@example.com')
    await user.type(screen.getByLabelText(/current password/i), 'oldpass')
    await user.type(screen.getByLabelText(/^new password$/i), 'newpass1')
    await user.type(screen.getByLabelText(/confirm new password/i), 'newpass2')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
    expect(screen.queryByText('Name is required')).not.toBeInTheDocument()
  })

  it('shows success and resets fields on valid submission', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/^name$/i), 'Alice')
    await user.type(screen.getByLabelText(/^email$/i), 'alice@example.com')
    await user.click(screen.getByRole('button', { name: /save settings/i }))

    expect(screen.getByText('Settings saved successfully!')).toBeInTheDocument()
    expect(screen.getByLabelText(/^name$/i)).toHaveValue('')
    expect(screen.getByLabelText(/^email$/i)).toHaveValue('')
  })
})
