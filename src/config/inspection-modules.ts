import DocumentsCheck from '@/components/inspection/DocumentsCheck'
import VehicleInfo from '@/components/inspection/VehicleInfo'
import BodyPhotos from '@/components/inspection/BodyPhotos'
import MechanicalCheck from '@/components/inspection/MechanicalCheck'
import FrontSection from '@/components/inspection/FrontSection'
import EngineCompartment from '@/components/inspection/EngineCompartment'
import RightFrontBody from '@/components/inspection/RightFrontBody'
import RightFrontInterior from '@/components/inspection/RightFrontInterior'
import RightRearBody from '@/components/inspection/RightRearBody'
import RightRearInterior from '@/components/inspection/RightRearInterior'
import RearSection from '@/components/inspection/RearSection'
import TrunkInterior from '@/components/inspection/TrunkInterior'
import LeftRearBody from '@/components/inspection/LeftRearBody'
import LeftRearInterior from '@/components/inspection/LeftRearInterior'
import LeftFrontBody from '@/components/inspection/LeftFrontBody'
import LeftFrontInterior from '@/components/inspection/LeftFrontInterior'
import FireWaterCheck from '@/components/inspection/FireWaterCheck'
import VideoRecording from '@/components/inspection/VideoRecording'

export const COMPONENT_REGISTRY: Record<string, any> = {
    'documents': DocumentsCheck,
    'vehicle-info': VehicleInfo,
    'body-photos': BodyPhotos,
    'mechanical': MechanicalCheck,
    'front': FrontSection,
    'engine': EngineCompartment,
    'right-front-body': RightFrontBody,
    'right-front-interior': RightFrontInterior,
    'right-rear-body': RightRearBody,
    'right-rear-interior': RightRearInterior,
    'rear': RearSection,
    'trunk': TrunkInterior,
    'left-rear-body': LeftRearBody,
    'left-rear-interior': LeftRearInterior,
    'left-front-body': LeftFrontBody,
    'left-front-interior': LeftFrontInterior,
    'fire-water': FireWaterCheck,
    'video': VideoRecording,
}
