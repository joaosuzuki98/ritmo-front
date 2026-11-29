import { useState } from 'react'
import { ScrollView, Text } from 'react-native'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'

import { BottomSheetLayout } from '../../../components/BottomSheetLayout'
import { FormActionButton } from '../../../components/FormActionButton'
import { FormTextInput } from '../../../components/FormTextInput'
import { useFocusedInputScroll } from '../../../hooks/useFocusedInputScroll'
import { useTranslation } from '../../../localization/useTranslation'
import { profileScreenStyles as styles } from '../ProfileScreen.styles'

const invitationSchema = z.object({
    handle: z
        .string()
        .trim()
        .toLowerCase()
        .transform(value => value.replace(/^@/, ''))
        .pipe(
            z.string().regex(/^[a-z0-9_.]{3,30}$/, 'Enter a valid identifier.'),
        ),
})
type InvitationForm = z.infer<typeof invitationSchema>
type AddFriendModalProps = {
    onClose: () => void
    onSend: (handle: string) => Promise<void>
}

export const AddFriendModal = ({ onClose, onSend }: AddFriendModalProps) => {
    const { t } = useTranslation()
    const { scrollRef, ensureFocusedInputVisible, handleScroll } =
        useFocusedInputScroll()
    const [message, setMessage] = useState('')
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<InvitationForm>({
        defaultValues: { handle: '' },
        resolver: zodResolver(invitationSchema),
    })
    const submit = async ({ handle }: InvitationForm) => {
        setMessage('')
        try {
            await onSend(handle)
            setMessage('Invitation sent.')
        } catch (error) {
            const status = axios.isAxiosError(error)
                ? error.response?.status
                : undefined
            setMessage(
                status === 404
                    ? 'User not found.'
                    : status === 409
                    ? 'A friendship or invitation already exists.'
                    : status === 422
                    ? 'You cannot invite yourself.'
                    : 'Could not send invitation. Connect and try again.',
            )
        }
    }
    return (
        <BottomSheetLayout
            avoidKeyboardOnAndroid
            isVisible
            onClose={onClose}
            isCloseDisabled={isSubmitting}
            closeAccessibilityLabel={t('Close add friend')}
            title={t('Add a friend')}
            heightMode="max"
        >
            <ScrollView
                ref={scrollRef}
                contentContainerStyle={styles.editForm}
                keyboardShouldPersistTaps="handled"
                onFocus={ensureFocusedInputVisible}
                onLayout={ensureFocusedInputVisible}
                onContentSizeChange={ensureFocusedInputVisible}
                onScroll={handleScroll}
                scrollEventThrottle={16}
            >
                <Text style={styles.editHelp}>{t('Friend identifier')}</Text>
                <Controller
                    control={control}
                    name="handle"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <FormTextInput
                            accessibilityLabel={t('Friend identifier')}
                            autoCapitalize="none"
                            autoCorrect={false}
                            editable={!isSubmitting}
                            hasError={Boolean(errors.handle)}
                            onBlur={onBlur}
                            onChangeText={text => {
                                setMessage('')
                                onChange(text)
                            }}
                            placeholder="@identifier"
                            value={value}
                        />
                    )}
                />
                {errors.handle?.message ? (
                    <Text
                        accessibilityLiveRegion="polite"
                        style={styles.editError}
                    >
                        {t(errors.handle.message)}
                    </Text>
                ) : null}
                {message ? (
                    <Text
                        accessibilityLiveRegion="polite"
                        style={styles.editHelp}
                    >
                        {t(message)}
                    </Text>
                ) : null}
                <FormActionButton
                    isLoading={isSubmitting}
                    onPress={handleSubmit(submit)}
                    title={t('Send invitation')}
                />
            </ScrollView>
        </BottomSheetLayout>
    )
}
