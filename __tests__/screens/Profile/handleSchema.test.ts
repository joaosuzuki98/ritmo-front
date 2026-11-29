import { handleSchema } from '../../../src/screens/Profile/handleSchema'

describe('handle validation', () => {
    it('normalizes valid input', () => {
        expect(
            handleSchema.parse({ name: 'Ana', handle: ' Ana.SILVA_1 ' }).handle,
        ).toBe('ana.silva_1')
    })
    it.each(['ab', '@ana', 'ação', 'a'.repeat(31)])('rejects %s', handle => {
        expect(handleSchema.safeParse({ name: 'Ana', handle }).success).toBe(
            false,
        )
    })
})
