import { useEffect, useState } from 'react'
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native'

import {
    getBackendIp,
    isValidBackendIp,
    saveBackendIp,
} from '../../../constants/api'
import { colors } from '../../../styles/colors'
import { spacing } from '../../../styles/spacing'
import { typography } from '../../../styles/typography'

type BackendIpModalProps = {
    isVisible: boolean
    onClose: () => void
}

export const BackendIpModal = ({ isVisible, onClose }: BackendIpModalProps) => {
    const [ip, setIp] = useState('')
    const [error, setError] = useState('')
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        if (isVisible) {
            setIp(getBackendIp())
            setError('')
        }
    }, [isVisible])

    const handleSave = async () => {
        if (!isValidBackendIp(ip.trim())) {
            setError('Informe um endereço IPv4 válido.')
            return
        }
        setIsSaving(true)
        try {
            await saveBackendIp(ip)
            onClose()
        } catch {
            setError('Não foi possível salvar o endereço. Tente novamente.')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <Modal
            visible={isVisible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.backdrop}
            >
                <View style={styles.card}>
                    <Text style={styles.title}>Endereço do servidor</Text>
                    <Text style={styles.description}>
                        Informe apenas o IP do computador. A porta 3020 será
                        usada automaticamente.
                    </Text>
                    <TextInput
                        accessibilityLabel="Endereço IP do servidor"
                        autoCapitalize="none"
                        autoCorrect={false}
                        keyboardType="decimal-pad"
                        maxLength={15}
                        onChangeText={value => {
                            setIp(value)
                            setError('')
                        }}
                        placeholder="10.208.82.161"
                        placeholderTextColor={colors.textMuted}
                        style={styles.input}
                        value={ip}
                    />
                    {error ? (
                        <Text
                            accessibilityLiveRegion="polite"
                            style={styles.error}
                        >
                            {error}
                        </Text>
                    ) : null}
                    <View style={styles.actions}>
                        <Pressable
                            accessibilityLabel="Cancelar"
                            accessibilityRole="button"
                            onPress={onClose}
                            disabled={isSaving}
                        >
                            <Text style={styles.action}>Cancelar</Text>
                        </Pressable>
                        <Pressable
                            accessibilityLabel="Salvar"
                            accessibilityRole="button"
                            onPress={handleSave}
                            disabled={isSaving}
                        >
                            <Text style={styles.action}>Salvar</Text>
                        </Pressable>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        justifyContent: 'center',
        padding: spacing.lg,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    card: {
        backgroundColor: colors.onboardingBackground,
        borderRadius: spacing.md,
        padding: spacing.lg,
    },
    title: {
        color: colors.white,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.heading.fontSize,
    },
    description: {
        color: colors.onboardingMuted,
        fontFamily: typography.fontFamily,
        marginTop: spacing.md,
    },
    input: {
        color: colors.white,
        borderBottomColor: colors.onboardingMuted,
        borderBottomWidth: 1,
        minHeight: spacing.touchTarget,
        marginTop: spacing.md,
    },
    error: { color: colors.danger, marginTop: spacing.sm },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: spacing.lg,
        marginTop: spacing.lg,
    },
    action: {
        color: colors.white,
        fontFamily: typography.semiboldFontFamily,
        padding: spacing.sm,
    },
})
