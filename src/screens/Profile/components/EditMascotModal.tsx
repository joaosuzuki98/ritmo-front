import { useState } from 'react'
import { ScrollView, Text, View, Pressable } from 'react-native'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'

import { BottomSheetLayout } from '../../../components/BottomSheetLayout'
import { FormActionButton } from '../../../components/FormActionButton'
import { FormTextInput } from '../../../components/FormTextInput'
import { Mascot } from '../../../components/Mascot'
import { API_BASE_URL } from '../../../constants/api'
import type { User } from '../../../database'
import { synchronizeDatabase } from '../../../database/sync/synchronize'
import { useFocusedInputScroll } from '../../../hooks/useFocusedInputScroll'
import { useTranslation } from '../../../localization/useTranslation'
import { colors } from '../../../styles/colors'
import { parseOwnedMascots } from '../../../utils/ownedMascots'
import { mascotSchema, type MascotFormData } from '../mascotSchema'
import { profileScreenStyles as styles } from '../ProfileScreen.styles'

type EditMascotModalProps = {
    currentUser: User
    onClose: () => void
}

export const EditMascotModal = ({
    currentUser,
    onClose,
}: EditMascotModalProps) => {
    const { t } = useTranslation()
    const { scrollRef, ensureFocusedInputVisible, handleScroll } =
        useFocusedInputScroll()
    const [selected, setSelected] = useState(currentUser.mascotType ?? 'moon')
    const [isSaving, setIsSaving] = useState(false)
    const [message, setMessage] = useState('')
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<MascotFormData>({
        defaultValues: { name: currentUser.mascotName ?? '' },
        resolver: zodResolver(mascotSchema),
    })
    const mascots = [
        'moon',
        ...parseOwnedMascots(currentUser.ownedMascotsSnapshot),
    ]

    const handleSave = async ({ name }: MascotFormData) => {
        if (isSaving) return
        if (
            ![
                'moon',
                ...parseOwnedMascots(currentUser.ownedMascotsSnapshot),
            ].includes(selected)
        ) {
            setMessage('This mascot is no longer available.')
            return
        }
        setIsSaving(true)
        setMessage('')
        try {
            await currentUser.database.write(async () => {
                await currentUser.update(user => {
                    user.mascotType = selected
                    user.mascotName = name
                })
            })
            try {
                await synchronizeDatabase({ baseUrl: API_BASE_URL })
                onClose()
            } catch {
                setMessage(
                    'Mascot saved locally. It will sync when you reconnect.',
                )
            }
        } catch {
            setMessage('Could not save mascot. Please try again.')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <BottomSheetLayout
            avoidKeyboardOnAndroid
            isVisible
            onClose={onClose}
            isCloseDisabled={isSaving}
            closeAccessibilityLabel={t('Close edit mascot')}
            title={t('Edit mascot')}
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
                <Text style={styles.editHelp}>{t('Your mascots')}</Text>
                <View className="flex-row flex-wrap">
                    {mascots.map(type => (
                        <Pressable
                            key={type}
                            accessibilityRole="button"
                            accessibilityLabel={`${t('Equip mascot')}: ${type}`}
                            accessibilityState={{
                                selected: selected === type,
                                disabled: isSaving,
                            }}
                            disabled={isSaving}
                            onPress={() => setSelected(type)}
                            className={
                                selected === type
                                    ? 'items-center mr-4 mb-3'
                                    : 'items-center mr-4 mb-3 opacity-60'
                            }
                        >
                            <Mascot type={type} width={56} height={56} />
                            <Text
                                style={{
                                    color:
                                        selected === type
                                            ? colors.onboardingPurple
                                            : colors.text,
                                }}
                            >
                                {type}
                            </Text>
                        </Pressable>
                    ))}
                </View>
                <Text style={styles.editHelp}>{t('Mascot name')}</Text>
                <Controller
                    control={control}
                    name="name"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <FormTextInput
                            accessibilityLabel={t('Mascot name')}
                            editable={!isSaving}
                            hasError={Boolean(errors.name)}
                            maxLength={30}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            onFocus={ensureFocusedInputVisible}
                            value={value}
                        />
                    )}
                />
                {errors.name?.message ? (
                    <Text style={styles.editError}>
                        {t(errors.name.message)}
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
                    isLoading={isSaving}
                    onPress={handleSubmit(handleSave)}
                    title={t('Save')}
                />
            </ScrollView>
        </BottomSheetLayout>
    )
}
