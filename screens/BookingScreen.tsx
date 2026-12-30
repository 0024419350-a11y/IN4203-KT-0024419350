import { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { formatPrice } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

interface FormErrors {
  fullName?: string;
  phone?: string;
}

const BREAKFAST_FEE_PER_NIGHT = 50000;

export default function BookingScreen({ route, navigation }: Props) {
  const { homestay } = route.params;
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [nights, setNights] = useState(1);
  const [hasBreakfast, setHasBreakfast] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [showModal, setShowModal] = useState(false);

  const roomTotal = homestay.price * nights;
  const breakfastTotal = hasBreakfast ? BREAKFAST_FEE_PER_NIGHT * nights : 0;
  const totalPrice = roomTotal + breakfastTotal;

  const decreaseNights = () => setNights((prev) => Math.max(1, prev - 1));
  const increaseNights = () => setNights((prev) => prev + 1);

  const handleFullNameChange = (value: string) => {
    setFullName(value);
    if (errors.fullName) {
      setErrors((prev) => ({ ...prev, fullName: undefined }));
    }
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handleSubmit = () => {
    const newErrors: FormErrors = {};
    if (!fullName.trim()) {
      newErrors.fullName = 'Họ tên không được để trống';
    }
    if (!/^0\d{9}$/.test(phone.trim())) {
      newErrors.phone = 'Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setShowModal(true);
    }
  };

  const handleConfirm = () => {
    setShowModal(false);
    Alert.alert('Thành công', 'Đặt phòng thành công!', [
      { text: 'OK', onPress: () => navigation.popToTop() },
    ]);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.summaryCard}>
        <View style={styles.summaryInfo}>
          <Text style={styles.summaryName}>{homestay.name}</Text>
          <Text style={styles.summaryArea}>{homestay.area}</Text>
        </View>
        <Text style={styles.summaryPrice}>{formatPrice(homestay.price)}</Text>
      </View>

      <View style={styles.formCard}>
        <View style={styles.field}>
          <Text style={styles.label}>Họ tên</Text>
          <TextInput
            style={[styles.input, errors.fullName && styles.inputError]}
            value={fullName}
            onChangeText={handleFullNameChange}
            placeholder="Nhập họ và tên"
            placeholderTextColor={colors.mute}
          />
          {errors.fullName ? (
            <Text style={styles.errorText}>{errors.fullName}</Text>
          ) : null}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Số điện thoại</Text>
          <TextInput
            style={[styles.input, errors.phone && styles.inputError]}
            value={phone}
            onChangeText={handlePhoneChange}
            placeholder="Ví dụ: 0912345678"
            placeholderTextColor={colors.mute}
            keyboardType="phone-pad"
          />
          {errors.phone ? (
            <Text style={styles.errorText}>{errors.phone}</Text>
          ) : null}
        </View>

        <View style={styles.stepperRow}>
          <Text style={styles.label}>Số đêm</Text>
          <View style={styles.stepper}>
            <Pressable
              onPress={decreaseNights}
              disabled={nights <= 1}
              style={({ pressed }) => [
                styles.stepperButton,
                nights <= 1 && styles.stepperButtonDisabled,
                pressed && nights > 1 && styles.buttonPressed,
              ]}
            >
              <Text
                style={[
                  styles.stepperButtonText,
                  nights <= 1 && styles.stepperButtonTextDisabled,
                ]}
              >
                -
              </Text>
            </Pressable>
            <Text style={styles.nightsValue}>{nights}</Text>
            <Pressable
              onPress={increaseNights}
              style={({ pressed }) => [
                styles.stepperButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.stepperButtonText}>+</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.switchRow}>
          <View style={styles.switchLabelGroup}>
            <Text style={styles.label}>Có ăn sáng</Text>
            <Text style={styles.subLabel}>+50.000 đ / đêm</Text>
          </View>
          <Switch
            value={hasBreakfast}
            onValueChange={setHasBreakfast}
            trackColor={{ false: '#d1d1d6', true: colors.brand }}
          />
        </View>

        <View style={styles.totalBox}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>
              Tiền phòng ({nights} đêm)
            </Text>
            <Text style={styles.totalValue}>{formatPrice(roomTotal)}</Text>
          </View>
          {hasBreakfast ? (
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>
                Ăn sáng ({nights} đêm)
              </Text>
              <Text style={styles.totalValue}>
                {formatPrice(breakfastTotal)}
              </Text>
            </View>
          ) : null}
          <View style={styles.totalDivider} />
          <View style={styles.totalRow}>
            <Text style={styles.grandTotalLabel}>Tổng tiền dự kiến</Text>
            <Text style={styles.grandTotalValue}>
              {formatPrice(totalPrice)}
            </Text>
          </View>
        </View>

        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Xác nhận</Text>
        </Pressable>
      </View>

      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Xác nhận đặt phòng</Text>

            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Homestay</Text>
              <Text style={styles.modalValue}>{homestay.name}</Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Giá</Text>
              <Text style={styles.modalValue}>
                {formatPrice(homestay.price)}
              </Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Họ tên</Text>
              <Text style={styles.modalValue}>{fullName.trim()}</Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Số điện thoại</Text>
              <Text style={styles.modalValue}>{phone.trim()}</Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Ăn sáng</Text>
              <Text style={styles.modalValue}>
                {hasBreakfast ? 'Có' : 'Không'}
              </Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Số đêm</Text>
              <Text style={styles.modalValue}>{nights} đêm</Text>
            </View>
            <View style={styles.modalRow}>
              <Text style={styles.modalLabel}>Tổng tiền</Text>
              <Text style={styles.modalTotalValue}>
                {formatPrice(totalPrice)}
              </Text>
            </View>

            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setShowModal(false)}
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.cancelButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.cancelButtonText}>Huỷ</Text>
              </Pressable>
              <Pressable
                onPress={handleConfirm}
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.confirmButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.confirmButtonText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    padding: space.md,
    gap: space.md,
    paddingBottom: space.lg,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#e5e5ea',
    padding: space.md,
  },
  summaryInfo: {
    flex: 1,
    gap: 2,
  },
  summaryName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  summaryArea: {
    fontSize: 13,
    color: colors.mute,
  },
  summaryPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.brand,
  },
  formCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#e5e5ea',
    padding: space.lg,
    gap: space.md,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },
  input: {
    backgroundColor: colors.bg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d1d1d6',
    paddingHorizontal: space.md,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.ink,
  },
  inputError: {
    borderColor: colors.accent,
  },
  errorText: {
    fontSize: 13,
    color: colors.accent,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  stepperButton: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: '#d1d1d6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperButtonDisabled: {
    opacity: 0.45,
  },
  stepperButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
  },
  stepperButtonTextDisabled: {
    color: colors.mute,
  },
  nightsValue: {
    minWidth: 28,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  switchLabelGroup: {
    gap: 2,
  },
  subLabel: {
    fontSize: 12,
    color: colors.mute,
  },
  totalBox: {
    backgroundColor: colors.bg,
    borderRadius: 12,
    padding: space.md,
    gap: 6,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
  },
  totalLabel: {
    fontSize: 14,
    color: colors.mute,
  },
  totalValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
  },
  totalDivider: {
    height: 1,
    backgroundColor: '#e5e5ea',
    marginVertical: 2,
  },
  grandTotalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
  },
  grandTotalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.brand,
  },
  button: {
    backgroundColor: colors.brand,
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: space.sm,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.md,
  },
  modalCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    gap: space.md,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
    textAlign: 'center',
  },
  modalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.md,
  },
  modalLabel: {
    fontSize: 14,
    color: colors.mute,
  },
  modalValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
    flexShrink: 1,
    textAlign: 'right',
  },
  modalTotalValue: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.brand,
    flexShrink: 1,
    textAlign: 'right',
  },
  modalActions: {
    flexDirection: 'row',
    gap: space.sm,
    marginTop: space.sm,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: '#d1d1d6',
  },
  cancelButtonText: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: colors.brand,
  },
  confirmButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
