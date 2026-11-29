import { useState } from 'react'
import { ScrollView, Text } from 'react-native'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { Controller, useForm } from 'react-hook-form'

import { BottomSheetLayout } from '../../../components/BottomSheetLayout'
import { FormActionButton } from '../../../components/FormActionButton'
import { FormTextInput } from '../../../components/FormTextInput'
import { API_BASE_URL } from '../../../constants/api'
import { database, type User } from '../../../database'
import { synchronizeDatabase } from '../../../database/sync/synchronize'
import { useFocusedInputScroll } from '../../../hooks/useFocusedInputScroll'
import { useTranslation } from '../../../localization/useTranslation'
import { profileEndpoints } from '../../../services/endpoints/profile'
import { handleSchema, type HandleFormData } from '../handleSchema'
import { profileScreenStyles as styles } from '../ProfileScreen.styles'

type EditHandleModalProps = {
    currentUser: User
    onClose: () => void
}

export const EditHandleModal = ({
    currentUser,
    onClose,
}: EditHandleModalProps) => {
    const { t } = useTranslation()
    const { scrollRef, ensureFocusedInputVisible, handleScroll } =
        useFocusedInputScroll()
    const [isBusy, setIsBusy] = useState(false)
    const [isHandleConfirmed, setIsHandleConfirmed] = useState(false)
    const [isSyncPending, setIsSyncPending] = useState(false)
    const [message, setMessage] = useState('')
    const {
        control,
        handleSubmit,
        clearErrors,
        setError,
        formState: { errors },
    } = useForm<HandleFormData>({
        defaultValues: {
            name: currentUser.name,
            handle: currentUser.handle ?? '',
        },
        resolver: zodResolver(handleSchema),
    })

    const saveProfile = async ({ name, handle }: HandleFormData) => {
        if (!handle && currentUser.handle) {
            setError('handle', { message: 'Please enter an identifier.' })
            return
        }
        setIsBusy(true)
        setMessage('')
        let handleConfirmed = isHandleConfirmed
        try {
            if (!isSyncPending) {
                if (
                    handle &&
                    handle !== currentUser.handle &&
                    !isHandleConfirmed
                ) {
                    try {
                        await profileEndpoints.updateHandle(handle)
                        handleConfirmed = true
                        setIsHandleConfirmed(true)
                    } catch (error) {
                        if (
                            axios.isAxiosError(error) &&
                            error.response?.status === 409
                        ) {
                            setError('handle', {
                                message: 'Identifier is unavailable.',
                            })
                        } else {
                            setMessage(
                                'Could not save identifier. Connect and try again.',
                            )
                        }
                        return
                    }
                }
                try {
                    if (name !== currentUser.name) {
                        await database.write(async () => {
                            await currentUser.update(record => {
                                record.name = name
                                record.updatedAt = new Date()
                            })
                        })
                    }
                } catch {
                    setMessage(
                        handleConfirmed
                            ? 'Identifier saved, but name could not be saved. Try again.'
                            : 'Could not save name. Please try again.',
                    )
                    return
                }
                setIsSyncPending(true)
            }
            try {
                await synchronizeDatabase({ baseUrl: API_BASE_URL })
                onClose()
            } catch {
                setMessage(
                    'Profile saved, but sync failed. Retry or close and sync later.',
                )
            }
        } finally {
            setIsBusy(false)
        }
    }

    return (
        <BottomSheetLayout
            avoidKeyboardOnAndroid
            isVisible
            onClose={onClose}
            isCloseDisabled={isBusy}
            closeAccessibilityLabel={t('Close edit profile')}
            title={t('Edit profile')}
            heightMode="max"
        >
            <ScrollView
                ref={scrollRef}
                contentContainerStyle={styles.editForm}
                keyboardShouldPersistTaps="handled"
                onContentSizeChange={ensureFocusedInputVisible}
                onFocus={ensureFocusedInputVisible}
                onLayout={ensureFocusedInputVisible}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.editHelp}>{t('Name')}</Text>
                <Controller
                    control={control}
                    name="name"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <FormTextInput
                            accessibilityLabel={t('Name')}
                            editable={!isBusy && !isSyncPending}
                            hasError={Boolean(errors.name)}
                            maxLength={100}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            value={value}
                        />
                    )}
                />
                {errors.name?.message ? (
                    <Text
                        accessibilityLiveRegion="polite"
                        style={styles.editError}
                    >
                        {t(errors.name.message)}
                    </Text>
                ) : null}
                <Text style={styles.editHelp}>{t('Identifier')}</Text>
                <Controller
                    control={control}
                    name="handle"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <FormTextInput
                            accessibilityLabel={t('Identifier')}
                            autoCapitalize="none"
                            autoCorrect={false}
                            editable={
                                !isBusy && !isHandleConfirmed && !isSyncPending
                            }
                            hasError={Boolean(errors.handle)}
                            maxLength={30}
                            onBlur={onBlur}
                            onChangeText={text => {
                                setMessage('')
                                clearErrors('handle')
                                onChange(text)
                            }}
                            placeholder={t('Identifier')}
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
                    isLoading={isBusy}
                    onPress={handleSubmit(saveProfile)}
                    title={t(isSyncPending ? 'Retry sync' : 'Save')}
                />
            </ScrollView>
        </BottomSheetLayout>
    )
}
